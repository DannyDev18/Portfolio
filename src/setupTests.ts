// Matchers de jest-dom: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// react-router v7 necesita TextEncoder/TextDecoder, que jsdom (Jest 27) no expone
Object.assign(globalThis, { TextEncoder, TextDecoder });
