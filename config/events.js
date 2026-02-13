/*
  EventEmitter allows parts of the app
  to react when something happens.
*/

const EventEmitter = require("events");

// Create shared event system
module.exports = new EventEmitter();
