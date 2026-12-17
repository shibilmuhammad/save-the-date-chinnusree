const { getRSVPs, verifyAdminAuth, WEDDING_SLUG } = require('./_storage');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization, x-admin-pin');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  if (!verifyAdminAuth(req)) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized: Invalid or missing admin passcode.',
    });
  }

  try {
    const { source, records } = await getRSVPs();

    let attendingParties = 0;
    let totalConfirmedGuests = 0;
    let decliningCount = 0;

    records.forEach((r) => {
      if (r.attendance === 'attending') {
        attendingParties++;
        totalConfirmedGuests += (Number(r.guest_count) || 1);
      } else {
        decliningCount++;
      }
    });

    return res.status(200).json({
      success: true,
      weddingSlug: WEDDING_SLUG,
      dataSource: source,
      summary: {
        totalResponses: records.length,
        attendingParties,
        totalConfirmedGuests,
        decliningCount,
      },
      rsvps: records,
    });
  } catch (error) {
    console.error('RSVP list error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to retrieve RSVP records.',
    });
  }
};
