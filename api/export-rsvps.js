const { getRSVPs, verifyAdminAuth } = require('./_storage');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  if (!verifyAdminAuth(req)) {
    return res.status(401).send('Unauthorized: Invalid or missing admin passcode.');
  }

  try {
    const { records } = await getRSVPs();

    function escapeCSV(val) {
      if (val === null || val === undefined) return '""';
      const str = String(val).replace(/"/g, '""');
      return `"${str}"`;
    }

    const headers = [
      'Date & Time (IST)',
      'Guest Full Name',
      'Attendance Decision',
      'Confirmed Guests',
      'Phone Number',
      'Note & Wishes',
    ];

    const rows = records.map((r) => {
      const date = r.created_at
        ? new Date(r.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        : '';
      const isAttending = r.attendance === 'attending';
      const decision = isAttending ? 'Joyfully accepts' : 'Regretfully declines';
      const count = isAttending ? (Number(r.guest_count) || 1) : 0;
      const note = r.wishes || r.note || '';
      return [
        escapeCSV(date),
        escapeCSV(r.name),
        escapeCSV(decision),
        escapeCSV(count),
        escapeCSV(r.phone || ''),
        escapeCSV(note),
      ].join(',');
    });

    // Prepend UTF-8 BOM (\uFEFF) so Excel opens UTF-8 characters properly
    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="RSVP_Responses_Chinnusree_Ashwanth.csv"');
    return res.status(200).send(csvContent);
  } catch (error) {
    console.error('CSV Export error:', error);
    return res.status(500).send('Error generating CSV export.');
  }
};
