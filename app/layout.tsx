'use client';

import { Inter } from 'next/font/google';
import './globals.css';
import { Provider } from 'react-redux';
import { store } from '@/lib/store';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '@/lib/theme';
const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>MCQ Test Application - Online Exam Platform</title>
        <meta name="description" content="Secure online MCQ test platform with JWT authentication, timer-based exams, and instant results" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="MCQ test, online exam, quiz platform, education, assessment" />
        <meta name="author" content="MCQ Test Team" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://mcq-test-app.com" />
      </head>
      <body className={inter.className}>
        <Provider store={store}>
          <ThemeProvider theme={theme}>
            {children}
          </ThemeProvider>
        </Provider>
      </body>
    </html>
  );
}