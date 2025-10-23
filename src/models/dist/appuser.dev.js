"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// src/models/AppUser.js
var DeviceSchema = new _mongoose["default"].Schema({
  deviceName: {
    type: String
  },
  deviceType: {
    type: String,
    "enum": ['android', 'ios', 'web']
  },
  deviceUniqueId: {
    type: String
  },
  firebaseToken: {
    type: String
  },
  // For push notifications
  lastLogin: {
    type: Date,
    "default": Date.now
  }
});
var AppUserSchema = new _mongoose["default"].Schema({
  userID: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  fullName: {
    type: String,
    required: [true, "Please provide a full name."],
    trim: true
  },
  email: {
    type: String,
    required: [true, "Please provide an email."],
    unique: true,
    lowercase: true,
    match: [/.+\@.+\..+/, "Please fill a valid email address"]
  },
  // ✅ NAYI CHANGE: Password field add ki gayi hai
  password: {
    type: String,
    required: [true, "Please provide a password."],
    select: false // Yeh password ko queries mein default tor par return nahi karega

  },
  profilePictureURL: {
    type: String,
    "default": 'https://i.ibb.co/cc4MBZG/Default-profile-picture-avatar-photo-placeholder-Vector-illustration.jpg'
  },
  phoneNumber: {
    type: String,
    trim: true
  },
  countryCode: {
    type: String
  },
  authType: {
    type: String,
    required: true,
    "enum": ['apple', 'google', 'email', 'phone'],
    "default": 'email'
  },
  socialId: {
    type: String,
    sparse: true,
    unique: true
  },
  devices: [DeviceSchema]
}, {
  timestamps: true
});

var _default = _mongoose["default"].models.AppUser || _mongoose["default"].model('AppUser', AppUserSchema);

exports["default"] = _default;