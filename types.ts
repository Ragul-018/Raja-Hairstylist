import React from 'react';

export interface Service {
  name: string;
  description: string;
  price: string;
  icon: React.ReactNode;
  className?: string;
}

export interface Review {
  name: string;
  username: string;
  body: string;
  img: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}