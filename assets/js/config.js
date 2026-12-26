// Site configuration. Everything that is specific to a placement season lives here.

// Shared fields of a batch of reported selections.
const SAMSUNG_EA = { company: 'Samsung E&A', offer: 'FTE', ctc: 8.5, base: 8.3, cat: 'Core' };
const NRI = { company: 'Nomura Research Institute (NRI)', role: 'Associate Consultant', offer: '6M + FTE', ctc: 17.7, stipend: 50, cat: 'Non Tech' };
const AIONOS = { company: 'Aionos.ai', role: 'Enterprise Sales and Pre Sales Architect', offer: '6M + PPO', stipend: 15, ctc: 12, cat: 'Non Tech' };
const CARRIER = { company: 'Carrier', ctc: 10, base: 9, cat: 'Core' };
const SIEMENS = { company: 'Siemens', offer: '6M + PPO', stipend: 45, ctc: 14, base: 14, cat: 'Tech' };
const SCALER_AI = { company: 'Scaler AI Labs', role: 'Software Engineer Intern', offer: '6M + PPO', ctc: 40, stipend: 75, cat: 'Tech' };

export const CONFIG = {
  defaultSeason: '2027',

  // How often the live season is re-read from Google Sheets while the page is open.
  refreshMinutes: 5,

  // Optional: a publishable key from https://logo.dev gives sharper logos.
  // Without it, logos come from Google's favicon service.
  logoDevToken: '',

  seasons: {
    '2027': {
      id: '2027',
      label: 'Placements 2027',
      batch: '2K23',
      live: true,
      // "2027 unoff stats" — must stay shared as "Anyone with the link can view".
      sheetId: '1E7CtZmrXG_YiV6bATHOLBa9NnSvvwh68MUqWdTsykL4',
      tabs: { students: 'Students', companies: 'Companies' },
      // Written by scripts/fetch-sheet.mjs on every deploy; used when the live read fails.
      snapshot: 'data/2027.json',
      // Selections from a second tracker, refreshed on every deploy; any the
      // sheet does not have yet are merged in (see mergeExtra in lib/match.js).
      extra: 'data/2027-extra.json',
      // Eligible branches per drive from the same tracker, shown on company pages.
      openings: 'data/2027-branches.json',
      // Eligible branches recorded by hand, for drives the tracker does not list
      // or lists wrongly: { company, manual: true, roles: [{ role, all, branches: ['CS', ...] }] }.
      openingsManual: [],
      // Corrections applied on top of the live data, matched by roll number.
      // They win over whatever the sheet says, on every refresh.
      overrides: [
        { roll: '23/EE/355', set: { cgpa: 8.4 } }, // Hiten Sharma
      ],
      // Selections reported directly, shown until the live data lists them
      // (same roll number at the same company), then ignored.
      // Companies whose process ended with no selections, shown as such even
      // while the live data still leaves their count blank.
      closedNoSelection: ['Cmart Solutions'],
      // Newest results first, as announced, for "Recently placed" when the
      // sheet's row order is out of date. Selections the sheet adds after
      // these still show above them.
      // Companies whose latest sheet row is old news, shown at the bottom of "Recently placed".
      recentDemote: ['Amazon'],
      recentOrder: ['Avaada Energy', 'Park+', 'Innodata India Pvt Ltd', 'PeopleStrong', 'United Airlines', 'Magicpin', 'Genpact', 'GoodSpace.ai', 'Open Network for Digital Commerce (ONDC)', 'Oracle'],
      reported: [
        // Samsung E&A FTE selections, announced 4 Nov 2026.
        { roll: '23/CH/097', name: 'Shashwat Yadav', cgpa: 7.243, branch: 'CH', role: 'GET (Execution)', ...SAMSUNG_EA },
        { roll: '23/CH/071', name: 'Sohil Samarajit M', cgpa: 9.216, branch: 'CH', role: 'GET (Process)', ...SAMSUNG_EA },
        { roll: '23/CE/158', name: 'Arun Tiwari', cgpa: 7.571, branch: 'CE', role: 'GET (CSA)', ...SAMSUNG_EA },
        { roll: '23/CE/079', name: 'Naman Gupta', cgpa: 8.952, branch: 'CE', role: 'GET (CSA)', ...SAMSUNG_EA },
        { roll: '23/CE/138', name: 'Utkarsh', cgpa: 8.485, branch: 'CE', role: 'GET (CSA)', ...SAMSUNG_EA },
        { roll: '23/EE/053', name: 'Aryan Upadhyay', cgpa: 8.456, branch: 'EE', role: 'GET (Electrical)', ...SAMSUNG_EA },
        { roll: '23/EE/116', name: 'Jayant Pant', cgpa: 8.464, branch: 'EE', role: 'GET (Electrical)', ...SAMSUNG_EA },
        { roll: '23/EE/342', name: 'Soumya Sen', cgpa: 7.928, branch: 'EE', role: 'GET (Electrical)', ...SAMSUNG_EA },
        { roll: '23/EE/256', name: 'Sumit Guin', cgpa: 7.463, branch: 'EE', role: 'GET (Electrical)', ...SAMSUNG_EA },
        { roll: '23/ME/033', name: 'Ajay Nayak', cgpa: 8.858, branch: 'ME', role: 'GET (Piping)', ...SAMSUNG_EA },
        { roll: '23/ME/058', name: 'Anujansh', cgpa: 8.799, branch: 'ME', role: 'GET (Piping)', ...SAMSUNG_EA },
        { roll: '23/ME/068', name: 'Arpit Tiwari', cgpa: 9.135, branch: 'ME', role: 'GET (Piping)', ...SAMSUNG_EA },
        { roll: '23/ME/117', name: 'Govind Garg', cgpa: 9.379, branch: 'ME', role: 'GET (Piping)', ...SAMSUNG_EA },
        { roll: '23/ME/167', name: 'Manjeet Kumar', cgpa: 8.674, branch: 'ME', role: 'GET (Piping)', ...SAMSUNG_EA },
        { roll: '23/ME/355', name: 'Rudransh Maliya', cgpa: 7.314, branch: 'ME', role: 'GET (Piping)', ...SAMSUNG_EA },
        // Scaler AI Labs 6M + PPO selections, announced 5 Nov 2026 (more expected).
        { roll: '23/IT/209', name: 'Aryan Goel', cgpa: 8.734, branch: 'IT', ...SCALER_AI },
        { roll: '23/EP/034', name: 'Devyansh Bhattacharya', cgpa: 8.772, branch: 'EP', ...SCALER_AI },
        { roll: '23/CS/462', name: 'Vishrut Grover', cgpa: 8.938, branch: 'CS', ...SCALER_AI },
        // EverythingRF LLP 6M + FTE selection, announced 5 Nov 2026 (posted CTC 6-8.4 LPA).
        { roll: '23/EC/203', name: 'Sonu Kumar', cgpa: 8.008, branch: 'EC', company: 'EverythingRF LLP', role: 'Graduate Engineer', offer: '6M + FTE', ctc: 8.4, cat: 'Core' },
        // Siemens 6M + PPO selections (Noida), announced 17 Nov 2026; PPO at 14 LPA base.
        { roll: '23/CS/368', name: 'Saloni Kumari', cgpa: 9.126, branch: 'CS', role: 'Software Engineer Intern', ...SIEMENS },
        { roll: '23/CS/417', name: 'Sudhanshu Yadav', cgpa: 8.538, branch: 'CS', role: 'Software Engineer Intern', ...SIEMENS },
        { roll: '23/CS/444', name: 'Unnat Agrawal', cgpa: 8.832, branch: 'CS', role: 'Software Engineer Intern', ...SIEMENS },
        { roll: '23/IT/109', name: 'Nidhi Dhankarghare', cgpa: 8.537, branch: 'IT', role: 'QA Testing Intern', ...SIEMENS },
        { roll: '23/IT/136', name: 'Ritik Saini', cgpa: 9.514, branch: 'IT', role: 'QA Testing Intern', ...SIEMENS },
        // ZS Associates 6M + FTE selection, announced 23 Nov 2026 (CTC 18-19 LPA; more expected).
        { roll: '23/CS/120', name: 'Deepansh Gupta', cgpa: 7.887, branch: 'CS', company: 'ZS Associates', role: 'Data Science Associate', offer: '6M + FTE', ctc: 19, cat: 'Tech' },
        // NRI 6M + FTE selections, announced 23 Nov 2026: CTC 17.70 LPA (+ 3 L retention bonus over 3 years).
        { roll: '23/EE/240', name: 'Shreya Prasad', cgpa: 9.651, branch: 'EE', ...NRI },
        { roll: '23/ME/067', name: 'Arpit Kumar', cgpa: 8.936, branch: 'ME', ...NRI },
        // Bloomberg FTE selection, announced 24 Nov 2026.
        { roll: '23/MC/038', name: 'Avni Dhir', cgpa: 8.722, branch: 'MC', company: 'Bloomberg', role: 'Data Management Professional', offer: 'FTE', ctc: 22, cat: 'Tech' },
        // Carrier selections, announced 15 Dec 2026: CTC 9 LPA base + 1 L; interns 30K/month.
        { roll: '23/ME/273', name: 'Tanishq Upadhyay', cgpa: 7.598, branch: 'ME', role: 'Engineering Intern', offer: '6M + PPO', stipend: 30, ...CARRIER },
        { roll: '23/AE/035', name: 'Khalid Mahmood', cgpa: 8.557, branch: 'AE', role: 'Engineering Intern', offer: '6M + PPO', stipend: 30, ...CARRIER },
        { roll: '23/ME/215', name: 'Ravi Vijay Thakur', cgpa: 8.012, branch: 'ME', role: 'Engineering Intern', offer: '6M + PPO', stipend: 30, ...CARRIER },
        { roll: '23/ME/094', name: 'Daksh', cgpa: 8.324, branch: 'ME', role: 'Engineering Intern', offer: '6M + PPO', stipend: 30, ...CARRIER },
        { roll: '23/EE/328', name: 'Piyush Antil', cgpa: 8.458, branch: 'EE', role: 'Engineering Intern', offer: '6M + PPO', stipend: 30, ...CARRIER },
        { roll: '23/EE/248', name: 'Siddharth Jain', cgpa: 7.229, branch: 'EE', role: 'Sales & Aftermarket GET', offer: 'FTE', ...CARRIER },
        { roll: '23/AE/125', name: 'Shamim Ashraf', cgpa: 7.831, branch: 'AE', role: 'Sales & Aftermarket GET', offer: 'FTE', ...CARRIER },
        { roll: '23/ME/023', name: 'Aditi Ajay Kumar', cgpa: 7.599, branch: 'ME', role: 'Sales & Aftermarket GET', offer: 'FTE', ...CARRIER },
        { roll: '23/ME/299', name: 'Yuvraj Singh', cgpa: 7.858, branch: 'ME', role: 'Sales & Aftermarket GET', offer: 'FTE', ...CARRIER },
        // Aionos.ai 6M + PPO selections, announced 16 Dec 2026 (12 LPA on PPO).
        { roll: '23/EC/136', name: 'Navyam Gupta', cgpa: 6.678, branch: 'EC', ...AIONOS },
        { roll: '23/AE/050', name: 'Priyanshu Sarraf', cgpa: 7.523, branch: 'AE', ...AIONOS },
        { roll: '23/CS/492', name: 'Oorjit Sharma', cgpa: 7.914, branch: 'CS', ...AIONOS },
        { roll: '23/CE/181', name: 'Divyansh Trivedi', cgpa: 7.302, branch: 'CE', ...AIONOS },
        // Quadeye 6M + PPO selections, announced 16 Dec 2026 (PPO CTC not announced).
        { roll: '23/IT/062', name: 'Harsh Jain', cgpa: 9.447, branch: 'IT', company: 'QuadEye securities', role: 'Operations Engineer', offer: '6M + PPO', stipend: 150, cat: 'Tech' },
        { roll: '23/CS/338', name: 'Rishabh Jha', cgpa: 9.349, branch: 'CS', company: 'QuadEye securities', role: 'Operations Engineer', offer: '6M + PPO', stipend: 150, cat: 'Tech' },
        // Nubra (Zanskar Securities) 6M + PPO selections, announced 17 Dec 2026; PPO CTC from the posting.
        { roll: '23/MC/128', name: 'Samay Jain', cgpa: 9.431, branch: 'MC', company: 'Nubra (Zanskar Securities)', role: 'Product Management Intern', offer: '6M + PPO', stipend: 70, ctc: 20, base: 15, cat: 'Non Tech' },
        { roll: '23/PE/023', name: 'Divyansh Sharma', cgpa: 7.109, branch: 'PE', company: 'Nubra (Zanskar Securities)', role: 'Product Management Intern', offer: '6M + PPO', stipend: 70, ctc: 20, base: 15, cat: 'Non Tech' },
        // GoodSpace.ai 6M + PPO extended selection, announced 19 Dec 2026.
        { roll: '23/EC/255', name: 'Aryan Khandelwal', cgpa: 6.102, branch: 'EC', company: 'GoodSpace.ai', role: 'Growth Marketer', offer: '6M + PPO', stipend: 30, ctc: 12, base: 9, cat: 'Non Tech' },
        // Genpact FTE selections, announced 19 Dec 2026.
        { roll: '23/EC/007', name: 'Achal Mishra', cgpa: 8.398, branch: 'EC', company: 'Genpact', role: 'CIP', offer: 'FTE', ctc: 12, base: 10, cat: 'Non Tech' },
        { roll: '23/EC/143', name: 'Niza Garg', cgpa: 8.272, branch: 'EC', company: 'Genpact', role: 'POS', offer: 'FTE', ctc: 12, base: 10, cat: 'Non Tech' },
        // United Airlines 6M + FTE extended selection, announced 21 Dec 2026.
        { roll: '23/CS/413', name: 'Sneha Panwar', cgpa: 8.157, branch: 'CS', company: 'United Airlines', role: 'Associate Analyst - DA', offer: '6M + FTE', stipend: 40, ctc: 12, base: 10.5, cat: 'Non Tech' },
        // Innodata: role not announced (drive had AI/ML, Full Stack, Data Engineer, Cybersecurity).
        { roll: '23/CS/469', name: 'Yash Goyal', cgpa: 7.767, branch: 'CS', company: 'Innodata India Pvt Ltd', offer: '6M + FTE', stipend: 30, ctc: 17, base: 14, cat: 'Tech' },
        { roll: '23/CS/407', name: 'Shubham Negi', cgpa: 8.428, branch: 'CS', company: 'Innodata India Pvt Ltd', offer: '6M + FTE', stipend: 30, ctc: 17, base: 14, cat: 'Tech' },
        { roll: '23/EP/121', name: 'Ankit Kumar', cgpa: 8.0, branch: 'EP', company: 'Innodata India Pvt Ltd', offer: '6M + FTE', stipend: 30, ctc: 17, base: 14, cat: 'Tech' },
        { roll: '23/EC/071', name: 'Dhruv Rai', cgpa: 7.464, branch: 'EC', company: 'Park+', role: 'SDE Backend Intern', offer: '6M + PPO', stipend: 30, ctc: 30.5, base: 8.5, cat: 'Tech' },
        { roll: '23/SE/116', name: 'Prashant Pal', cgpa: 8.176, branch: 'SE', company: 'Park+', role: 'SDE Backend Intern', offer: '6M + PPO', stipend: 30, ctc: 30.5, base: 8.5, cat: 'Tech' },
        { roll: '23/MC/151', name: 'Siddharth Jha', cgpa: 8.193, branch: 'MC', company: 'Park+', role: 'SDE Backend Intern', offer: '6M + PPO', stipend: 30, ctc: 30.5, base: 8.5, cat: 'Tech' },
        { roll: '23/EE/298', name: 'Yash Yadav', cgpa: 7.132, branch: 'EE', company: 'Park+', role: 'Product Intern', offer: '6M + PPO', stipend: 30, ctc: 30.5, base: 8.5, cat: 'Non Tech' },
        { roll: '23/CS/050', name: 'Anand Pakharia', cgpa: 8.535, branch: 'CS', company: 'Avaada Energy', role: 'Graduate Engineer Trainee (GET)', offer: 'FTE', ctc: 7, cat: 'Core' },
        { roll: '23/CS/056', name: 'Anish Gupta', cgpa: 7.415, branch: 'CS', company: 'Avaada Energy', role: 'Graduate Engineer Trainee (GET)', offer: 'FTE', ctc: 7, cat: 'Core' },
        { roll: '23/SE/181', name: 'Yug', cgpa: 7.904, branch: 'SE', company: 'Avaada Energy', role: 'Graduate Engineer Trainee (GET)', offer: 'FTE', ctc: 7, cat: 'Core' },
        { roll: '23/IT/082', name: 'Keshav Bansal', cgpa: 8.759, branch: 'IT', company: 'Avaada Energy', role: 'Graduate Engineer Trainee (GET)', offer: 'FTE', ctc: 7, cat: 'Core' },
        { roll: '23/EE/308', name: 'Anmol Kapoor', cgpa: 7.957, branch: 'EE', company: 'Avaada Energy', role: 'Graduate Engineer Trainee (GET)', offer: 'FTE', ctc: 7, cat: 'Core' },
        { roll: '23/EE/012', name: 'Aditya Ansh Vishwakarma', cgpa: 8.37, branch: 'EE', company: 'Avaada Energy', role: 'Graduate Engineer Trainee (GET)', offer: 'FTE', ctc: 7, cat: 'Core' },
        { roll: '23/ME/342', name: 'Sarannye Rathi', cgpa: 7.576, branch: 'ME', company: 'Avaada Energy', role: 'Graduate Engineer Trainee (GET)', offer: 'FTE', ctc: 7, cat: 'Core' },
        { roll: '23/ME/019', name: 'Abhishek Singh', cgpa: 8.365, branch: 'ME', company: 'Avaada Energy', role: 'Graduate Engineer Trainee (GET)', offer: 'FTE', ctc: 7, cat: 'Core' },
        // Tech Mahindra AI Engineer; Abhay Diwakar (25/DSC/25, M.Tech) left out.
        { roll: '23/EE/178', name: 'Prakhar Singh', cgpa: 8.136, branch: 'EE', company: 'Tech Mahindra', role: 'AI Engineer', offer: 'FTE', ctc: 10, cat: 'Tech' },
        { roll: '23/CS/248', name: 'Mayank Singh', cgpa: 7.592, branch: 'CS', company: 'Tech Mahindra', role: 'AI Engineer', offer: 'FTE', ctc: 10, cat: 'Tech' },
        { roll: '23/EE/334', name: 'Rakshit Yadav', cgpa: 7.522, branch: 'EE', company: 'Tech Mahindra', role: 'AI Engineer', offer: 'FTE', ctc: 10, cat: 'Tech' },
        { roll: '23/EC/130', name: 'Medhansh Mathur', cgpa: 6.885, branch: 'EC', company: 'Tech Mahindra', role: 'AI Engineer', offer: 'FTE', ctc: 10, cat: 'Tech' },
        // HCLTech Agentic AI Developer; Vaibhav Kumar (2K22/EE/289, earlier batch) left out, as in the sheet.
        { roll: '23/EE/144', name: 'Manjeet', cgpa: 8.389, branch: 'EE', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EE/004', name: 'Aayush Mishra', cgpa: 7.056, branch: 'EE', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EE/320', name: 'Krrish Kumar', cgpa: 8.215, branch: 'EE', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EE/168', name: 'Panshul Singh', cgpa: 8.413, branch: 'EE', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EC/155', name: 'Pratik Singh Negi', cgpa: 7.394, branch: 'EC', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/IT/023', name: 'Anuj Pal', cgpa: 7.563, branch: 'IT', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EE/338', name: 'Satyanand Choudhary', cgpa: 7.952, branch: 'EE', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EC/227', name: 'Vikash Kumar Yadav', cgpa: 7.701, branch: 'EC', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EE/309', name: 'Anshul Yadav', cgpa: 7.665, branch: 'EE', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/IT/155', name: 'Shubham', cgpa: 7.351, branch: 'IT', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/MC/200', name: 'Sachin Kumar', cgpa: 7.521, branch: 'MC', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/CS/428', name: 'Swetank Chaudhary', cgpa: 7.559, branch: 'CS', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/SE/195', name: 'Ankur Kumar Singh', cgpa: 7.892, branch: 'SE', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EC/048', name: 'Aviral Mishra', cgpa: 7.152, branch: 'EC', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/MC/206', name: 'Mohd Mursaleen', cgpa: 8.1, branch: 'MC', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/EE/191', name: 'Raj Shekhar', cgpa: 6.972, branch: 'EE', company: 'HCLTech', role: 'Agentic AI Developer', offer: 'FTE', ctc: 10, base: 8, cat: 'Tech' },
        { roll: '23/CS/291', name: 'Om', cgpa: 7.992, branch: 'CS', company: 'DOTPE', role: 'Engineering Internship (Software)', offer: '6M + PPO', stipend: 25, ctc: 10, base: 7, cat: 'Tech' },
        // Maruti Suzuki: no posting in the sheet yet and no CTC in the announcement.
        { roll: '23/ME/312', name: 'Aayushi Kumar Rana', cgpa: 7.584, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/322', name: 'Aryan Pathak', cgpa: 8.378, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/292', name: 'Vyom Raturi', cgpa: 9.378, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/338', name: 'Prerit Singh', cgpa: 7.549, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/337', name: 'Parth Khatri', cgpa: 6.909, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/211', name: 'Rajeev', cgpa: 8.669, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/125', name: 'Harsh Chauhan', cgpa: 8.407, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/200', name: 'Pranav Saini', cgpa: 8.215, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/013', name: 'Abhinav Kumar', cgpa: 7.723, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/ME/326', name: 'Chandramani Singh', cgpa: 7.757, branch: 'ME', company: 'Maruti Suzuki', offer: 'FTE', cat: 'Core' },
        { roll: '23/CE/187', name: 'Vikramaditya Sharma', cgpa: 8.894, branch: 'CE', company: 'Energy Infratech', role: 'GET', offer: '6M + PPO', stipend: 35, ctc: 6, base: 6, cat: 'Core' },
        { roll: '23/EE/337', name: 'Sambhav', cgpa: 7.22, branch: 'EE', company: 'Energy Infratech', role: 'GET', offer: '6M + PPO', stipend: 35, ctc: 6, base: 6, cat: 'Core' },
        { roll: '23/EN/101', name: 'Naman Bishambhu', cgpa: 7.719, branch: 'EN', company: 'Energy Infratech', role: 'GET', offer: '6M + PPO', stipend: 35, ctc: 6, base: 6, cat: 'Core' },
        { roll: '23/EN/051', name: 'Priyam Simalti', cgpa: 7.453, branch: 'EN', company: 'Energy Infratech', role: 'GET', offer: '6M + PPO', stipend: 35, ctc: 6, base: 6, cat: 'Core' },
        { roll: '23/ME/016', name: 'Abhishek', cgpa: 8.228, branch: 'ME', company: 'Energy Infratech', role: 'GET', offer: '6M + PPO', stipend: 35, ctc: 6, base: 6, cat: 'Core' },
        // Raamtel: M.Tech selections (Rishabh Yadav, Kartik) left out.
        { roll: '23/EC/030', name: 'Anurag Tiwari', cgpa: 6.823, branch: 'EC', company: 'Raamtel Solution', role: 'Field Application Engineer (FAE)', offer: '6M + FTE', stipend: 43.75, ctc: 6, base: 5.25, cat: 'Core' },
        { roll: '23/EC/203', name: 'Sonu Kumar', cgpa: 8.008, branch: 'EC', company: 'Raamtel Solution', role: 'Field Application Engineer (FAE)', offer: '6M + FTE', stipend: 43.75, ctc: 6, base: 5.25, cat: 'Core' },
        { roll: '23/EC/176', name: 'Sahil', cgpa: 8.445, branch: 'EC', company: 'Raamtel Solution', role: 'Field Application Engineer (FAE)', offer: '6M + FTE', stipend: 43.75, ctc: 6, base: 5.25, cat: 'Core' },
        // AtkinsRealis: rolls looked up on ResultHub; Kirti Upadhyay (Structural Engineering, M.Tech) left out.
        { roll: '23/EE/319', name: 'Keshav Tibriwalla', cgpa: 8.489, branch: 'EE', company: 'AtkinsRealis', role: 'Graduate Engineer', offer: 'FTE', ctc: 6.65, base: 5.65, cat: 'Core' },
        { roll: '23/EE/336', name: 'Rishav Verma', cgpa: 8.156, branch: 'EE', company: 'AtkinsRealis', role: 'Graduate Engineer', offer: 'FTE', ctc: 6.65, base: 5.65, cat: 'Core' },
        { roll: '23/EC/107', name: 'Keshav', cgpa: 8.279, branch: 'EC', company: 'AtkinsRealis', role: 'Graduate Engineer', offer: 'FTE', ctc: 6.65, base: 5.65, cat: 'Core' },
        { roll: '23/CH/032', name: 'Jai Tanwar', cgpa: 7.403, branch: 'CH', company: 'AtkinsRealis', role: 'Graduate Engineer', offer: 'FTE', ctc: 6.65, base: 5.65, cat: 'Core' },
        // Ai+ Smartphone hardware-side roles; CTC from the announcement (not in the sheet's posting).
        { roll: '23/EC/163', name: 'Rakshit Gupta', cgpa: 5.749, branch: 'EC', company: 'Ai+ Smartphone', role: 'BSP & Device Bring Up', offer: 'FTE', ctc: 8, cat: 'Tech' },
        { roll: '23/EE/277', name: 'Vaibhav Maurya', cgpa: 6.279, branch: 'EE', company: 'Ai+ Smartphone', role: 'BSP & Device Bring Up', offer: 'FTE', ctc: 8, cat: 'Tech' },
        { roll: '23/EE/005', name: 'Abhaas Bhargava', cgpa: 7.731, branch: 'EE', company: 'Ai+ Smartphone', role: 'Hardware Engineer', offer: 'FTE', ctc: 8, cat: 'Tech' },
      ],
      // Batch size per branch and per CGPA band (from the sheet's Analytics tab).
      branchStrength: {
        CS: 517, IT: 189, SE: 192, MC: 183, EC: 247, EE: 293, EP: 114,
        ME: 302, AE: 80, PE: 73, EN: 72, CE: 150, CH: 74, BT: 66,
      },
      cgpaBands: [
        { label: '>= 9.5', min: 9.5, max: null, total: 56 },
        { label: '9.0 - 9.5', min: 9.0, max: 9.5, total: 194 },
        { label: '8.5 - 9.0', min: 8.5, max: 9.0, total: 393 },
        { label: '8.0 - 8.5', min: 8.0, max: 8.5, total: 457 },
        { label: '7.5 - 8.0', min: 7.5, max: 8.0, total: 410 },
        { label: '7.0 - 7.5', min: 7.0, max: 7.5, total: 329 },
        { label: '6.5 - 7.0', min: 6.5, max: 7.0, total: 211 },
        { label: '< 6.5', min: null, max: 6.5, total: 518 },
      ],
    },
    '2028': {
      id: '2028',
      label: 'Internships 2028',
      batch: '2K24',
      live: false,
      // Summer internship selections, company by company (no student names).
      // Refreshed by scripts/fetch-2028.mjs on every deploy.
      kind: 'internship',
      data: 'data/2028.json',
    },
    '2026': {
      id: '2026',
      label: 'Placements 2026',
      batch: '2K22',
      live: false,
      // Frozen archive built by scripts/build_2026.py (includes branch strength & CGPA bands).
      data: 'data/2026.json',
    },
  },
};

export const SEASON_IDS = ['2028', '2027', '2026'];

// The seasons the 2026 vs 2027 page compares.
export const COMPARE_IDS = ['2027', '2026'];

export const BRANCHES = {
  CS: { name: 'Computer Science & Engineering', short: 'CSE' },
  CO: { name: 'Computer Engineering', short: 'COE' },
  IT: { name: 'Information Technology', short: 'IT' },
  SE: { name: 'Software Engineering', short: 'SE' },
  MC: { name: 'Mathematics & Computing', short: 'MCE' },
  EC: { name: 'Electronics & Communication', short: 'ECE' },
  EE: { name: 'Electrical Engineering', short: 'EE' },
  EP: { name: 'Engineering Physics', short: 'EP' },
  ME: { name: 'Mechanical Engineering', short: 'ME' },
  AE: { name: 'Mechanical & Automotive Engineering', short: 'MAM' },
  PE: { name: 'Production & Industrial Engineering', short: 'PIE' },
  EN: { name: 'Environmental Engineering', short: 'ENE' },
  CE: { name: 'Civil Engineering', short: 'CE' },
  CH: { name: 'Chemical Engineering', short: 'CHE' },
  BT: { name: 'Biotechnology', short: 'BT' },
  MISC: { name: 'Other programmes (M.Tech, MBA, other batches)', short: 'Others' },
};

export const CATEGORIES = ['Tech', 'Non Tech', 'Core'];
