"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.POST = POST;

var _server = require("next/server");

var _mongodb = _interopRequireDefault(require("@/lib/mongodb"));

var _AppUser = _interopRequireDefault(require("@/models/AppUser"));

var _bcryptjs = _interopRequireDefault(require("bcryptjs"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// File: src/app/api/auth/register/route.js
// Database connection
// Aapka Mongoose Model
function POST(request) {
  var body, fullName, email, password, phoneNumber, type, socialId, profilePictureURL, deviceName, deviceType, deviceUniqueId, firebaseToken, client, db, existingUser, hashedPassword, newUser;
  return regeneratorRuntime.async(function POST$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(request.json());

        case 3:
          body = _context.sent;
          fullName = body.fullName, email = body.email, password = body.password, phoneNumber = body.phoneNumber, type = body.type, socialId = body.socialId, profilePictureURL = body.profilePictureURL, deviceName = body.deviceName, deviceType = body.deviceType, deviceUniqueId = body.deviceUniqueId, firebaseToken = body.firebaseToken; // Zaroori fields check karein

          if (!(!fullName || !email || !password)) {
            _context.next = 7;
            break;
          }

          return _context.abrupt("return", _server.NextResponse.json({
            success: false,
            message: "Full name, email, and password are required."
          }, {
            status: 400
          }));

        case 7:
          _context.next = 9;
          return regeneratorRuntime.awrap(_mongodb["default"]);

        case 9:
          client = _context.sent;
          db = client.db(process.env.DB_NAME || "spacr"); // Check karein ke user pehle se exist karta hai ya nahi

          _context.next = 13;
          return regeneratorRuntime.awrap(db.collection('appusers').findOne({
            email: email
          }));

        case 13:
          existingUser = _context.sent;

          if (!existingUser) {
            _context.next = 16;
            break;
          }

          return _context.abrupt("return", _server.NextResponse.json({
            success: false,
            message: "User with this email already exists."
          }, {
            status: 409
          } // 409 Conflict status code
          ));

        case 16:
          _context.next = 18;
          return regeneratorRuntime.awrap(_bcryptjs["default"].hash(password, 10));

        case 18:
          hashedPassword = _context.sent;
          // 4. AppUser model ke mutabiq naya user object banayein
          newUser = new _AppUser["default"]({
            // NOTE: API response mein jo userID aati hai, woh yahan generate hogi
            // Hum aek temporary UUID istemal kar sakte hain ya API se aane wali ID
            userID: crypto.randomUUID(),
            fullName: fullName,
            email: email,
            // Yahan HASHED password save hoga, original nahi
            // Note: Aapko AppUser model mein password field add karna hoga
            // password: hashedPassword, 
            phoneNumber: phoneNumber,
            authType: type,
            socialId: socialId,
            profilePictureURL: profilePictureURL,
            devices: [{
              deviceName: deviceName,
              deviceType: deviceType,
              deviceUniqueId: deviceUniqueId,
              firebaseToken: firebaseToken
            }]
          }); // 5. User ko database mein save karein
          // Hum Mongoose model ka istemal nahi kar rahe, direct save karenge

          _context.next = 22;
          return regeneratorRuntime.awrap(db.collection('appusers').insertOne(newUser.toObject()));

        case 22:
          console.log("✅ New user successfully saved to 'appusers' collection."); // 6. Kamyabi ka response wapas bhejein

          return _context.abrupt("return", _server.NextResponse.json({
            success: true,
            message: "User registered successfully."
          }, {
            status: 201
          } // 201 Created status code
          ));

        case 26:
          _context.prev = 26;
          _context.t0 = _context["catch"](0);
          console.error("❌ Registration API Error:", _context.t0);
          return _context.abrupt("return", _server.NextResponse.json({
            success: false,
            message: "An error occurred on the server."
          }, {
            status: 500
          }));

        case 30:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 26]]);
}