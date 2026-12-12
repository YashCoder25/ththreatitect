// Stock media from Pexels, loaded from their CDN. Swap these URLs for your own files any time.
const pexels = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;

export const video = {
  src: 'https://videos.pexels.com/video-files/5377280/5377280-uhd_2560_1440_25fps.mp4',
  poster: 'https://images.pexels.com/videos/5377280/pexels-photo-5377280.jpeg?auto=compress&w=1260',
};

const f = (title, text, id, alt, rows) => ({ title, text, photo: pexels(id), alt, rows });

export const features = [
  f('Dashboard experience', 'One starting point for your security programme.', 5380582, 'Two people working at computers in a dim room',
    [['Open items', 'What still needs a decision or a fix.'], ['Recent activity', 'What changed since your last visit.'], ['Upcoming reviews', 'Dates to prepare for.']]),
  f('Risk visibility', 'See which risks matter and who owns them.', 6963098, 'A person reading code across several monitors',
    [['Risk register', 'Each risk recorded in one list.'], ['Owners', 'A named person for every risk.'], ['Treatment plans', 'What will be done, and by when.']]),
  f('Threat analysis', 'Put findings in the context of your systems.', 5380595, 'A person in a hoodie using a computer in a dark room',
    [['Test findings', 'Results from security testing.'], ['Affected assets', 'The systems each finding touches.'], ['Suggested fixes', 'Next steps, ordered by risk.']]),
  f('Security insights', 'Turn monitoring and intelligence into next actions.', 5475752, 'Hands typing on a laptop lit in purple',
    [['Escalations', 'Alerts that need your attention.'], ['Leak notices', 'Exposed credentials or data.'], ['Recommendations', 'Practical actions to take.']]),
  f('Compliance management', 'Keep audit preparation in one place.', 5483147, 'A man wearing an identification card',
    [['Controls', 'Requirements and their status.'], ['Policies', 'Current, approved versions.'], ['Evidence', 'Proof ready for your auditor.']]),
  f('Centralized information', 'Find security records without chasing files.', 5380589, 'A monitor displaying green code',
    [['Reports', 'Assessment and monitoring reports.'], ['Documents', 'Plans, policies and procedures.'], ['Decisions', 'What was agreed, and why.']]),
];
