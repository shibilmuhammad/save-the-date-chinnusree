const { saveRSVP, WEDDING_SLUG } = require('./_storage');
const { sendRsvpNotification } = require('./_email');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const attendance = body.attendance === 'declining' || body.attendance === 'blessings'
      ? body.attendance
      : 'attending';
    const parsedCount = parseInt(body.guestCount, 10);
    const guestCount = attendance === 'attending' ? Math.max(1, Math.min(10, parsedCount || 1)) : 0;
    const note = String(body.note || body.wishes || '').trim();

    if (!name || name.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Please enter your full name (at least 2 characters).',
      });
    }

    const rsvpPayload = {
      name: name.slice(0, 120),
      phone: phone.slice(0, 30),
      attendance,
      guestCount,
      note: note.slice(0, 1000),
      timestamp: body.timestamp || new Date().toISOString(),
    };

    const result = await saveRSVP(rsvpPayload);

    let emailStatus = null;
    try {
      emailStatus = await sendRsvpNotification(rsvpPayload);
    } catch (emailErr) {
      console.warn('Notification email dispatch failed:', emailErr.message);
    }

    return res.status(200).json({
      success: true,
      storage: result.storedIn,
      ...(result.storageError ? { storageError: result.storageError } : {}),
      weddingSlug: WEDDING_SLUG,
      notified: Boolean(emailStatus && emailStatus.sent),
      emailProvider: (emailStatus && emailStatus.provider) || null,
      ...(emailStatus && emailStatus.resendError ? { fallbackReason: emailStatus.resendError } : {}),
      ...(emailStatus && !emailStatus.sent && emailStatus.error ? { emailError: emailStatus.error } : {}),
      message:
        attendance === 'attending'
          ? "Thank you! We're so excited to celebrate with you."
          : 'Thank you for letting us know. Your warm wishes mean so much to us.',
    });
  } catch (error) {
    console.error('RSVP submission error:', error);
    return res.status(500).json({
      success: false,
      error: 'An unexpected error occurred while saving your RSVP. Please try again.',
    });
  }
};
