import javascript from '../assets/certificates/javascript.webp';
import primeVogue from '../assets/certificates/prime-vogue.webp';
import problemSolving from '../assets/certificates/problem-solving.webp';
import react from '../assets/certificates/react.webp';
import sql from '../assets/certificates/sql.webp';

export const degree = {
  title: 'B.Tech, Computer Science',
  school: 'Kalinga Institute of Industrial Technology, Bhubaneswar',
  dates: '2018 – 2022',
  grade: '8.48',
};

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image: string;
  height: number;
}

export const certificates: Certificate[] = [
  { title: 'React (Basic)', issuer: 'HackerRank', date: 'Jul 2021', image: react, height: 825 },
  {
    title: 'JavaScript (Basic)',
    issuer: 'HackerRank',
    date: 'Jul 2021',
    image: javascript,
    height: 825,
  },
  { title: 'SQL (Basic)', issuer: 'HackerRank', date: 'Apr 2021', image: sql, height: 825 },
  {
    title: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    date: 'Apr 2021',
    image: problemSolving,
    height: 825,
  },
  {
    title: 'Front-end internship',
    issuer: 'Prime Vogue',
    date: 'Jul – Sep 2021',
    image: primeVogue,
    height: 780,
  },
];
