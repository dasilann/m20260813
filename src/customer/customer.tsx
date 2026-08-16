import { useState } from 'react';

function Customer() {
  const [pageBackgroundColor, setPageBackgroundColor] = useState('#ff0000');

  return (
    <div style={{ backgroundColor: pageBackgroundColor, padding: '16px' }}>
      <h1 id="h1i">הגדרות</h1>

      <div>
        <label htmlFor="pageBackgroundColor">צבע דף:</label>
        <input
          type="color"
          name="userprops.pageBackgroundColor"
          id="pageBackgroundColor"
          value={pageBackgroundColor}
          onChange={(event) => setPageBackgroundColor(event.target.value)}
        />
      </div>

      <p id="moblie" className="aboutconnect">
        01254-254-254
      </p>
      
      <p id="mail" className="aboutconnect">
        office@holywood.com
      </p>

      <p id="tel" className="aboutconnect">
        001-800-HOLLYWOOD
      </p>
    </div>
  );
}

export default Customer;

