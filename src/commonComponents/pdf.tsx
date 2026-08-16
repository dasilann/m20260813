import React from 'react';

type PdfViewerProps = {
  pdfurl?: string;
};

function PdfViewer({ pdfurl }: PdfViewerProps) {

  // Replace with your local public folder path or external URL
  const pdfUrl = pdfurl || "'../../public/ReadMe.pdf";
if (pdfUrl===undefined) 
      {
        return
      }
      
  return (
    
    <div style={{ width: '100%', height: '100vh' }}>
      <iframe
        src={pdfUrl}
        title="PDF Presentation"
        width="100%"
        height="100%"
        style={{ border: 'none' }}
      />
    </div>
  );
}
export default PdfViewer;