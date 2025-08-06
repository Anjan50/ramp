// Test script for URL extraction
import { extractUrlFromHtml } from './src/lib/extractUrlFromHtml.js';
import fs from 'fs';

// Read the test HTML file
const testHtml = fs.readFileSync('./test-pattern.html', 'utf8');

// Test the extraction
const result = extractUrlFromHtml(testHtml);
console.log('Extracted URL:', result);
console.log('Expected: htt');
console.log('Test passed:', result === 'htt'); 