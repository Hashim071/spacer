"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.POST = POST;

var _server = require("next/server");

var _mongodb = _interopRequireDefault(require("@/lib/mongodb"));

var _AppUser = _interopRequireDefault(require("@/models/AppUser"));

var _bcryptjs = _interopRequireDefault(require("bcryptjs"));

var _session = require("@/lib/session");

var _headers = require("next/headers");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// File: src/app/api/auth/login/route.js
// Hum session ke liye ek alag file banayenge
function POST(request) {
  var _ref, email, password, user, passwordsMatch, expires, sessionPayload, session;

  return regeneratorRuntime.async(function POST$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(request.json());

        case 3:
          _ref = _context.sent;
          email = _ref.email;
          password = _ref.password;

          if (!(!email || !password)) {
            _context.next = 8;
            break;
          }

          return _context.abrupt("return", _server.NextResponse.json({
            success: false,
            message: "Email and password are required."
          }, {
            status: 400
          }));

        case 8:
          _context.next = 10;
          return regeneratorRuntime.awrap(_mongodb["default"]);

        case 10:
          _context.next = 12;
          return regeneratorRuntime.awrap(_AppUser["default"].findOne({
            email: email
          }).select('+password'));

        case 12:
          user = _context.sent;

          if (user) {
            _context.next = 15;
            break;
          }

          return _context.abrupt("return", _server.NextResponse.json({
            success: false,
            message: "Invalid credentials."
          }, {
            status: 401
          }));

        case 15:
          _context.next = 17;
          return regeneratorRuntime.awrap(_bcryptjs["default"].compare(password, user.password));

        case 17:
          passwordsMatch = _context.sent;

          if (passwordsMatch) {
            _context.next = 20;
            break;
          }

          return _context.abrupt("return", _server.NextResponse.json({
            success: false,
            message: "Invalid credentials."
          }, {
            status: 401
          }));

        case 20:
          // Session create karein
          expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 ghante ka session

          sessionPayload = {
            userID: user.userID,
            fullName: user.fullName,
            email: user.email,
            expires: expires
          }; // Session ko encrypt karke cookie mein set karein

          _context.next = 24;
          return regeneratorRuntime.awrap((0, _session.encrypt)(sessionPayload));

        case 24:
          session = _context.sent;
          (0, _headers.cookies)().set('session', session, {
            expires: expires,
            httpOnly: true
          });
          return _context.abrupt("return", _server.NextResponse.json({
            success: true,
            message: "Login successful."
          }));

        case 29:
          _context.prev = 29;
          _context.t0 = _context["catch"](0);
          console.error("Login API Error:", _context.t0);
          return _context.abrupt("return", _server.NextResponse.json({
            success: false,
            message: "An error occurred on the server."
          }, {
            status: 500
          }));

        case 33:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 29]]);
}