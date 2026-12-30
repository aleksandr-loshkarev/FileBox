'use strict';

const signature = (hex) => Buffer.from(hex.replaceAll(' ', ''), 'hex');
const fileTypes = [
  {
    type: 'PNG',
    bytes: signature('89 50 4E 47 0D 0A 1A 0A'),
    offset: 0,
    mime: 'image/png',
  },
  {
    type: 'JPEG',
    bytes: signature('FF D8 FF'),
    offset: 0,
    mime: 'image/jpeg',
  },
  {
    type: 'PDF',
    bytes: signature('25 50 44 46 2D'),
    offset: 0,
    mime: 'application/pdf',
  }
];

function detectType(buffer) {
  return fileTypes.find(({ offset, bytes }) =>
    buffer.subarray(offset, offset + bytes.length).equals(bytes)
  );
}

module.exports = { detectType };
