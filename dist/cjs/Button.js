import React from "react";
import { jsx as _jsx } from "react/jsx-runtime";
export default function Button(_ref) {
  var children = _ref.children,
    onClick = _ref.onClick;
  return /*#__PURE__*/_jsx("button", {
    onClick: onClick,
    style: {
      padding: '10px 20px',
      background: '#2563EB',
      color: '#FFF',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer'
    },
    children: children
  });
}