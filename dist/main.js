"use strict";

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var images = ['img/1.jpg', 'img/2.jpg', 'img/3.jpg', 'img/4.jpg', 'img/5.jpg', 'img/6.jpg', 'img/7.jpg', 'img/8.jpg', 'img/9.jpg', 'img/10.jpg'];
var currentImageIndex = 0;
var shuffledImages = [];

// Fisher-Yates shuffle algorithm
function shuffleArray(array) {
  for (var i = array.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var _ref = [array[j], array[i]];
    array[i] = _ref[0];
    array[j] = _ref[1];
  }
}
function setNextImage() {
  if (currentImageIndex >= shuffledImages.length) {
    var lastImage = shuffledImages[shuffledImages.length - 1];
    shuffleArray(shuffledImages);
    if (shuffledImages.length > 1 && shuffledImages[0] === lastImage) {
      var _ref2 = [shuffledImages[1], shuffledImages[0]];
      shuffledImages[0] = _ref2[0];
      shuffledImages[1] = _ref2[1];
    }
    currentImageIndex = 0;
  }
  var imageUrl = shuffledImages[currentImageIndex];
  document.body.style.backgroundImage = "url('".concat(imageUrl, "')");
  currentImageIndex++;
}
shuffledImages = [].concat(images);
shuffleArray(shuffledImages);
setNextImage();
setInterval(setNextImage, 5 * 60 * 1000);
var timeElement = document.getElementById('time');
var weatherElement = document.getElementById('weather');
function updateTime() {
  var now = new Date();
  var hours = String(now.getHours()).padStart(2, '0');
  var minutes = String(now.getMinutes()).padStart(2, '0');
  timeElement.textContent = "".concat(hours, ":").concat(minutes);
}
setInterval(updateTime, 1000);
updateTime();
function getWeatherIcon(weatherCode) {
  var iconMap = {
    0: 'soleado.svg',
    1: 'parcial.svg',
    2: 'nublado.svg',
    3: 'nublado.svg',
    45: 'nublado.svg',
    48: 'nublado.svg',
    51: 'lluvia.svg',
    53: 'lluvia.svg',
    55: 'lluvia.svg',
    61: 'lluvia.svg',
    63: 'lluvia.svg',
    65: 'lluvia.svg',
    66: 'nieve.svg',
    67: 'nieve.svg',
    71: 'nieve.svg',
    73: 'nieve.svg',
    75: 'nieve.svg',
    77: 'nieve.svg',
    80: 'lluvia.svg',
    81: 'lluvia.svg',
    82: 'tormenta.svg',
    85: 'nieve.svg',
    86: 'nieve.svg',
    95: 'tormenta.svg',
    96: 'tormenta.svg',
    99: 'tormenta.svg'
  };
  return "img/icon/".concat(iconMap[weatherCode] || 'soleado.svg');
}
function fetchWeather(_x, _x2, _x3) {
  return _fetchWeather.apply(this, arguments);
}
function _fetchWeather() {
  _fetchWeather = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(lat, lon, unit) {
    var tempUnit, url, response, data, temp, weatherCode, iconUrl, finalUnitSymbol, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          tempUnit = unit.toLowerCase();
          url = "https://api.open-meteo.com/v1/forecast?latitude=".concat(lat, "&longitude=").concat(lon, "&current_weather=true&temperature_unit=").concat(tempUnit, "&timezone=auto");
          _context.p = 1;
          _context.n = 2;
          return fetch(url);
        case 2:
          response = _context.v;
          _context.n = 3;
          return response.json();
        case 3:
          data = _context.v;
          temp = Math.round(data.current_weather.temperature);
          weatherCode = data.current_weather.weathercode;
          iconUrl = getWeatherIcon(weatherCode);
          finalUnitSymbol = tempUnit === 'fahrenheit' ? '°F' : '°C';
          weatherElement.innerHTML = "<span>".concat(temp).concat(finalUnitSymbol, "</span><img src=\"").concat(iconUrl, "\" alt=\"Weather icon\">");
          _context.n = 5;
          break;
        case 4:
          _context.p = 4;
          _t = _context.v;
          console.error('Error fetching weather:', _t);
          weatherElement.textContent = '';
        case 5:
          return _context.a(2);
      }
    }, _callee, null, [[1, 4]]);
  }));
  return _fetchWeather.apply(this, arguments);
}
var fahrenheitCountries = ['US', 'BS', 'KY', 'LR', 'PW', 'FM', 'MH'];
function fetchWeatherFromIp() {
  return _fetchWeatherFromIp.apply(this, arguments);
}
function _fetchWeatherFromIp() {
  _fetchWeatherFromIp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var preciseCoords,
      response,
      data,
      unit,
      lat,
      lon,
      _args2 = arguments,
      _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          preciseCoords = _args2.length > 0 && _args2[0] !== undefined ? _args2[0] : null;
          _context2.p = 1;
          _context2.n = 2;
          return fetch('https://ipapi.co/json/');
        case 2:
          response = _context2.v;
          _context2.n = 3;
          return response.json();
        case 3:
          data = _context2.v;
          unit = fahrenheitCountries.includes(data.country_code) ? 'fahrenheit' : 'celsius';
          lat = preciseCoords ? preciseCoords.latitude : data.latitude;
          lon = preciseCoords ? preciseCoords.longitude : data.longitude;
          fetchWeather(lat, lon, unit);
          _context2.n = 5;
          break;
        case 4:
          _context2.p = 4;
          _t2 = _context2.v;
          console.error('Error fetching location/weather by IP:', _t2);
          weatherElement.textContent = 'Weather unavailable';
        case 5:
          return _context2.a(2);
      }
    }, _callee2, null, [[1, 4]]);
  }));
  return _fetchWeatherFromIp.apply(this, arguments);
}
function initializeLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function (position) {
      fetchWeatherFromIp(position.coords);
    }, function () {
      fetchWeatherFromIp();
    });
  } else {
    fetchWeatherFromIp();
  }
}
initializeLocation();
setInterval(initializeLocation, 30 * 60 * 1000);