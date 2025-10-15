import React, { useState } from 'react';
import ListenButton from './ListenButton';

/**
 * Props:
 * - value: string (controlled value)
 * - onChange: function (event handler)
 * - placeholder: string
 * - textarea: boolean (if true, render textarea, else input)
 * - ...rest: any other props
 */
const TextBoxWithListen = ({ value, onChange, placeholder = '', textarea = true, ...rest }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {textarea ? (
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          {...rest}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          {...rest}
        />
      )}
      <ListenButton text={value} />
    </div>
  );
};

export default TextBoxWithListen; 