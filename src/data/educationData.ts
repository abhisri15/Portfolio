interface Education {
  institution: string;
  degree: string;
  date: string;
  location: string;
  gpa?: string;
}

export const educationData: Education[] = [
  {
    institution: 'International Institute of Information Technology Bhubaneswar (IIIT Bhubaneswar)',
    degree: 'B.Tech in Computer Science and Engineering',
    date: 'Dec 2021 - Jul 2025',
    location: 'Bhubaneswar, India',
    gpa: '9.27 / 10.0'
  },
];
