import fs from 'fs';
import path from 'path';

export async function post({ body }) {
  const commentsFilePath = path.resolve('./src/utils/comments.json');
  let comments = [];
  try {
    comments = JSON.parse(fs.readFileSync(commentsFilePath, 'utf-8'));
  } catch (error) {
    console.error('Error reading comments file:', error);
  }

  if (body.comment) {
    comments.push(body.comment);
    fs.writeFileSync(commentsFilePath, JSON.stringify(comments, null, 2));
    return {
      body: { success: true },
    };
  }

  return {
    status: 400,
    body: { success: false, error: 'Invalid comment' },
  };
}