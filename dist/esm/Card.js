import React from "react";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function Card(_ref) {
  var title = _ref.title,
    children = _ref.children;
  return /*#__PURE__*/_jsxs("div", {
    style: {
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      margin: '10px auto'
    },
    children: [/*#__PURE__*/_jsx("h3", {
      children: title
    }), /*#__PURE__*/_jsx("div", {
      children: children
    })]
  });
}