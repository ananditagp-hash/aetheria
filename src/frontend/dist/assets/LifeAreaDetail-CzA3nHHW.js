import { c as createLucideIcon, R as React2, s as clsx, r as reactExports, j as jsxRuntimeExports, a as cn, t as useParams, u as useNavigate, b as useAppStore, d as useAriaInsights, v as useLifeAreaGoals, w as useQuickLogs, x as useLifeAreaHistory, y as useSetLifeAreaGoal, m as motion, S as Skeleton, T as TrendingUp, z as Minus } from "./index-DjarlSE5.js";
import { A as ARIAInsightCard } from "./ARIAInsightCard-CmoQmPJ_.js";
import { S as Slot, c as cva, B as Button } from "./button-C8U0RFcu.js";
import { i as isFunction, D as Dot, f as findAllByType, E as ErrorBar, L as Layer, a as filterProps, C as Curve, A as Animate, b as interpolateNumber, c as isEqual, d as isNil, h as hasClipDot, e as LabelList, g as getValueByDataKey, u as uniqueId, G as Global, j as getCateCoordinateOfLine, k as generateCategoricalChart, X as XAxis, Y as YAxis, l as formatAxisMap, m as ArrowLeft, I as Input, R as ResponsiveContainer, T as Tooltip } from "./input-CRwvhy0W.js";
import { u as useLifeAreas } from "./useLifeAreas-DNnV_9BZ.js";
import { L as LIFE_AREAS } from "./index-BOKtvPtL.js";
import { P as Plus } from "./plus-DnokXUtj.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
var _excluded = ["type", "layout", "connectNulls", "ref"], _excluded2 = ["key"];
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}
function _objectWithoutProperties(source, excluded) {
  if (source == null) return {};
  var target = _objectWithoutPropertiesLoose(source, excluded);
  var key, i;
  if (Object.getOwnPropertySymbols) {
    var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
    for (i = 0; i < sourceSymbolKeys.length; i++) {
      key = sourceSymbolKeys[i];
      if (excluded.indexOf(key) >= 0) continue;
      if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
      target[key] = source[key];
    }
  }
  return target;
}
function _objectWithoutPropertiesLoose(source, excluded) {
  if (source == null) return {};
  var target = {};
  for (var key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      if (excluded.indexOf(key) >= 0) continue;
      target[key] = source[key];
    }
  }
  return target;
}
function _extends() {
  _extends = Object.assign ? Object.assign.bind() : function(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _toConsumableArray(arr) {
  return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
function _iterableToArray(iter) {
  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _arrayWithoutHoles(arr) {
  if (Array.isArray(arr)) return _arrayLikeToArray(arr);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
  return arr2;
}
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
  }
}
function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  Object.defineProperty(Constructor, "prototype", { writable: false });
  return Constructor;
}
function _callSuper(t, o, e) {
  return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _possibleConstructorReturn(self, call) {
  if (call && (_typeof(call) === "object" || typeof call === "function")) {
    return call;
  } else if (call !== void 0) {
    throw new TypeError("Derived constructors may only return object or undefined");
  }
  return _assertThisInitialized(self);
}
function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return self;
}
function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (_isNativeReflectConstruct = function _isNativeReflectConstruct2() {
    return !!t;
  })();
}
function _getPrototypeOf(o) {
  _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf2(o2) {
    return o2.__proto__ || Object.getPrototypeOf(o2);
  };
  return _getPrototypeOf(o);
}
function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } });
  Object.defineProperty(subClass, "prototype", { writable: false });
  if (superClass) _setPrototypeOf(subClass, superClass);
}
function _setPrototypeOf(o, p) {
  _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf2(o2, p2) {
    o2.__proto__ = p2;
    return o2;
  };
  return _setPrototypeOf(o, p);
}
function _defineProperty(obj, key, value) {
  key = _toPropertyKey(key);
  if (key in obj) {
    Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
  } else {
    obj[key] = value;
  }
  return obj;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(t);
}
var Line = /* @__PURE__ */ function(_PureComponent) {
  function Line2() {
    var _this;
    _classCallCheck(this, Line2);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, Line2, [].concat(args));
    _defineProperty(_this, "state", {
      isAnimationFinished: true,
      totalLength: 0
    });
    _defineProperty(_this, "generateSimpleStrokeDasharray", function(totalLength, length) {
      return "".concat(length, "px ").concat(totalLength - length, "px");
    });
    _defineProperty(_this, "getStrokeDasharray", function(length, totalLength, lines) {
      var lineLength = lines.reduce(function(pre, next) {
        return pre + next;
      });
      if (!lineLength) {
        return _this.generateSimpleStrokeDasharray(totalLength, length);
      }
      var count = Math.floor(length / lineLength);
      var remainLength = length % lineLength;
      var restLength = totalLength - length;
      var remainLines = [];
      for (var i = 0, sum = 0; i < lines.length; sum += lines[i], ++i) {
        if (sum + lines[i] > remainLength) {
          remainLines = [].concat(_toConsumableArray(lines.slice(0, i)), [remainLength - sum]);
          break;
        }
      }
      var emptyLines = remainLines.length % 2 === 0 ? [0, restLength] : [restLength];
      return [].concat(_toConsumableArray(Line2.repeat(lines, count)), _toConsumableArray(remainLines), emptyLines).map(function(line) {
        return "".concat(line, "px");
      }).join(", ");
    });
    _defineProperty(_this, "id", uniqueId("recharts-line-"));
    _defineProperty(_this, "pathRef", function(node) {
      _this.mainCurve = node;
    });
    _defineProperty(_this, "handleAnimationEnd", function() {
      _this.setState({
        isAnimationFinished: true
      });
      if (_this.props.onAnimationEnd) {
        _this.props.onAnimationEnd();
      }
    });
    _defineProperty(_this, "handleAnimationStart", function() {
      _this.setState({
        isAnimationFinished: false
      });
      if (_this.props.onAnimationStart) {
        _this.props.onAnimationStart();
      }
    });
    return _this;
  }
  _inherits(Line2, _PureComponent);
  return _createClass(Line2, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      if (!this.props.isAnimationActive) {
        return;
      }
      var totalLength = this.getTotalLength();
      this.setState({
        totalLength
      });
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate() {
      if (!this.props.isAnimationActive) {
        return;
      }
      var totalLength = this.getTotalLength();
      if (totalLength !== this.state.totalLength) {
        this.setState({
          totalLength
        });
      }
    }
  }, {
    key: "getTotalLength",
    value: function getTotalLength() {
      var curveDom = this.mainCurve;
      try {
        return curveDom && curveDom.getTotalLength && curveDom.getTotalLength() || 0;
      } catch (err) {
        return 0;
      }
    }
  }, {
    key: "renderErrorBar",
    value: function renderErrorBar(needClip, clipPathId) {
      if (this.props.isAnimationActive && !this.state.isAnimationFinished) {
        return null;
      }
      var _this$props = this.props, points = _this$props.points, xAxis = _this$props.xAxis, yAxis = _this$props.yAxis, layout = _this$props.layout, children = _this$props.children;
      var errorBarItems = findAllByType(children, ErrorBar);
      if (!errorBarItems) {
        return null;
      }
      var dataPointFormatter = function dataPointFormatter2(dataPoint, dataKey) {
        return {
          x: dataPoint.x,
          y: dataPoint.y,
          value: dataPoint.value,
          errorVal: getValueByDataKey(dataPoint.payload, dataKey)
        };
      };
      var errorBarProps = {
        clipPath: needClip ? "url(#clipPath-".concat(clipPathId, ")") : null
      };
      return /* @__PURE__ */ React2.createElement(Layer, errorBarProps, errorBarItems.map(function(item) {
        return /* @__PURE__ */ React2.cloneElement(item, {
          key: "bar-".concat(item.props.dataKey),
          data: points,
          xAxis,
          yAxis,
          layout,
          dataPointFormatter
        });
      }));
    }
  }, {
    key: "renderDots",
    value: function renderDots(needClip, clipDot, clipPathId) {
      var isAnimationActive = this.props.isAnimationActive;
      if (isAnimationActive && !this.state.isAnimationFinished) {
        return null;
      }
      var _this$props2 = this.props, dot = _this$props2.dot, points = _this$props2.points, dataKey = _this$props2.dataKey;
      var lineProps = filterProps(this.props, false);
      var customDotProps = filterProps(dot, true);
      var dots = points.map(function(entry, i) {
        var dotProps = _objectSpread(_objectSpread(_objectSpread({
          key: "dot-".concat(i),
          r: 3
        }, lineProps), customDotProps), {}, {
          index: i,
          cx: entry.x,
          cy: entry.y,
          value: entry.value,
          dataKey,
          payload: entry.payload,
          points
        });
        return Line2.renderDotItem(dot, dotProps);
      });
      var dotsProps = {
        clipPath: needClip ? "url(#clipPath-".concat(clipDot ? "" : "dots-").concat(clipPathId, ")") : null
      };
      return /* @__PURE__ */ React2.createElement(Layer, _extends({
        className: "recharts-line-dots",
        key: "dots"
      }, dotsProps), dots);
    }
  }, {
    key: "renderCurveStatically",
    value: function renderCurveStatically(points, needClip, clipPathId, props) {
      var _this$props3 = this.props, type = _this$props3.type, layout = _this$props3.layout, connectNulls = _this$props3.connectNulls;
      _this$props3.ref;
      var others = _objectWithoutProperties(_this$props3, _excluded);
      var curveProps = _objectSpread(_objectSpread(_objectSpread({}, filterProps(others, true)), {}, {
        fill: "none",
        className: "recharts-line-curve",
        clipPath: needClip ? "url(#clipPath-".concat(clipPathId, ")") : null,
        points
      }, props), {}, {
        type,
        layout,
        connectNulls
      });
      return /* @__PURE__ */ React2.createElement(Curve, _extends({}, curveProps, {
        pathRef: this.pathRef
      }));
    }
  }, {
    key: "renderCurveWithAnimation",
    value: function renderCurveWithAnimation(needClip, clipPathId) {
      var _this2 = this;
      var _this$props4 = this.props, points = _this$props4.points, strokeDasharray = _this$props4.strokeDasharray, isAnimationActive = _this$props4.isAnimationActive, animationBegin = _this$props4.animationBegin, animationDuration = _this$props4.animationDuration, animationEasing = _this$props4.animationEasing, animationId = _this$props4.animationId, animateNewValues = _this$props4.animateNewValues, width = _this$props4.width, height = _this$props4.height;
      var _this$state = this.state, prevPoints = _this$state.prevPoints, totalLength = _this$state.totalLength;
      return /* @__PURE__ */ React2.createElement(Animate, {
        begin: animationBegin,
        duration: animationDuration,
        isActive: isAnimationActive,
        easing: animationEasing,
        from: {
          t: 0
        },
        to: {
          t: 1
        },
        key: "line-".concat(animationId),
        onAnimationEnd: this.handleAnimationEnd,
        onAnimationStart: this.handleAnimationStart
      }, function(_ref) {
        var t = _ref.t;
        if (prevPoints) {
          var prevPointsDiffFactor = prevPoints.length / points.length;
          var stepData = points.map(function(entry, index) {
            var prevPointIndex = Math.floor(index * prevPointsDiffFactor);
            if (prevPoints[prevPointIndex]) {
              var prev = prevPoints[prevPointIndex];
              var interpolatorX = interpolateNumber(prev.x, entry.x);
              var interpolatorY = interpolateNumber(prev.y, entry.y);
              return _objectSpread(_objectSpread({}, entry), {}, {
                x: interpolatorX(t),
                y: interpolatorY(t)
              });
            }
            if (animateNewValues) {
              var _interpolatorX = interpolateNumber(width * 2, entry.x);
              var _interpolatorY = interpolateNumber(height / 2, entry.y);
              return _objectSpread(_objectSpread({}, entry), {}, {
                x: _interpolatorX(t),
                y: _interpolatorY(t)
              });
            }
            return _objectSpread(_objectSpread({}, entry), {}, {
              x: entry.x,
              y: entry.y
            });
          });
          return _this2.renderCurveStatically(stepData, needClip, clipPathId);
        }
        var interpolator = interpolateNumber(0, totalLength);
        var curLength = interpolator(t);
        var currentStrokeDasharray;
        if (strokeDasharray) {
          var lines = "".concat(strokeDasharray).split(/[,\s]+/gim).map(function(num) {
            return parseFloat(num);
          });
          currentStrokeDasharray = _this2.getStrokeDasharray(curLength, totalLength, lines);
        } else {
          currentStrokeDasharray = _this2.generateSimpleStrokeDasharray(totalLength, curLength);
        }
        return _this2.renderCurveStatically(points, needClip, clipPathId, {
          strokeDasharray: currentStrokeDasharray
        });
      });
    }
  }, {
    key: "renderCurve",
    value: function renderCurve(needClip, clipPathId) {
      var _this$props5 = this.props, points = _this$props5.points, isAnimationActive = _this$props5.isAnimationActive;
      var _this$state2 = this.state, prevPoints = _this$state2.prevPoints, totalLength = _this$state2.totalLength;
      if (isAnimationActive && points && points.length && (!prevPoints && totalLength > 0 || !isEqual(prevPoints, points))) {
        return this.renderCurveWithAnimation(needClip, clipPathId);
      }
      return this.renderCurveStatically(points, needClip, clipPathId);
    }
  }, {
    key: "render",
    value: function render() {
      var _filterProps;
      var _this$props6 = this.props, hide = _this$props6.hide, dot = _this$props6.dot, points = _this$props6.points, className = _this$props6.className, xAxis = _this$props6.xAxis, yAxis = _this$props6.yAxis, top = _this$props6.top, left = _this$props6.left, width = _this$props6.width, height = _this$props6.height, isAnimationActive = _this$props6.isAnimationActive, id = _this$props6.id;
      if (hide || !points || !points.length) {
        return null;
      }
      var isAnimationFinished = this.state.isAnimationFinished;
      var hasSinglePoint = points.length === 1;
      var layerClass = clsx("recharts-line", className);
      var needClipX = xAxis && xAxis.allowDataOverflow;
      var needClipY = yAxis && yAxis.allowDataOverflow;
      var needClip = needClipX || needClipY;
      var clipPathId = isNil(id) ? this.id : id;
      var _ref2 = (_filterProps = filterProps(dot, false)) !== null && _filterProps !== void 0 ? _filterProps : {
        r: 3,
        strokeWidth: 2
      }, _ref2$r = _ref2.r, r = _ref2$r === void 0 ? 3 : _ref2$r, _ref2$strokeWidth = _ref2.strokeWidth, strokeWidth = _ref2$strokeWidth === void 0 ? 2 : _ref2$strokeWidth;
      var _ref3 = hasClipDot(dot) ? dot : {}, _ref3$clipDot = _ref3.clipDot, clipDot = _ref3$clipDot === void 0 ? true : _ref3$clipDot;
      var dotSize = r * 2 + strokeWidth;
      return /* @__PURE__ */ React2.createElement(Layer, {
        className: layerClass
      }, needClipX || needClipY ? /* @__PURE__ */ React2.createElement("defs", null, /* @__PURE__ */ React2.createElement("clipPath", {
        id: "clipPath-".concat(clipPathId)
      }, /* @__PURE__ */ React2.createElement("rect", {
        x: needClipX ? left : left - width / 2,
        y: needClipY ? top : top - height / 2,
        width: needClipX ? width : width * 2,
        height: needClipY ? height : height * 2
      })), !clipDot && /* @__PURE__ */ React2.createElement("clipPath", {
        id: "clipPath-dots-".concat(clipPathId)
      }, /* @__PURE__ */ React2.createElement("rect", {
        x: left - dotSize / 2,
        y: top - dotSize / 2,
        width: width + dotSize,
        height: height + dotSize
      }))) : null, !hasSinglePoint && this.renderCurve(needClip, clipPathId), this.renderErrorBar(needClip, clipPathId), (hasSinglePoint || dot) && this.renderDots(needClip, clipDot, clipPathId), (!isAnimationActive || isAnimationFinished) && LabelList.renderCallByParent(this.props, points));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function getDerivedStateFromProps(nextProps, prevState) {
      if (nextProps.animationId !== prevState.prevAnimationId) {
        return {
          prevAnimationId: nextProps.animationId,
          curPoints: nextProps.points,
          prevPoints: prevState.curPoints
        };
      }
      if (nextProps.points !== prevState.curPoints) {
        return {
          curPoints: nextProps.points
        };
      }
      return null;
    }
  }, {
    key: "repeat",
    value: function repeat(lines, count) {
      var linesUnit = lines.length % 2 !== 0 ? [].concat(_toConsumableArray(lines), [0]) : lines;
      var result = [];
      for (var i = 0; i < count; ++i) {
        result = [].concat(_toConsumableArray(result), _toConsumableArray(linesUnit));
      }
      return result;
    }
  }, {
    key: "renderDotItem",
    value: function renderDotItem(option, props) {
      var dotItem;
      if (/* @__PURE__ */ React2.isValidElement(option)) {
        dotItem = /* @__PURE__ */ React2.cloneElement(option, props);
      } else if (isFunction(option)) {
        dotItem = option(props);
      } else {
        var key = props.key, dotProps = _objectWithoutProperties(props, _excluded2);
        var className = clsx("recharts-line-dot", typeof option !== "boolean" ? option.className : "");
        dotItem = /* @__PURE__ */ React2.createElement(Dot, _extends({
          key
        }, dotProps, {
          className
        }));
      }
      return dotItem;
    }
  }]);
}(reactExports.PureComponent);
_defineProperty(Line, "displayName", "Line");
_defineProperty(Line, "defaultProps", {
  xAxisId: 0,
  yAxisId: 0,
  connectNulls: false,
  activeDot: true,
  dot: true,
  legendType: "line",
  stroke: "#3182bd",
  strokeWidth: 1,
  fill: "#fff",
  points: [],
  isAnimationActive: !Global.isSsr,
  animateNewValues: true,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  hide: false,
  label: false
});
_defineProperty(Line, "getComposedData", function(_ref4) {
  var props = _ref4.props, xAxis = _ref4.xAxis, yAxis = _ref4.yAxis, xAxisTicks = _ref4.xAxisTicks, yAxisTicks = _ref4.yAxisTicks, dataKey = _ref4.dataKey, bandSize = _ref4.bandSize, displayedData = _ref4.displayedData, offset = _ref4.offset;
  var layout = props.layout;
  var points = displayedData.map(function(entry, index) {
    var value = getValueByDataKey(entry, dataKey);
    if (layout === "horizontal") {
      return {
        x: getCateCoordinateOfLine({
          axis: xAxis,
          ticks: xAxisTicks,
          bandSize,
          entry,
          index
        }),
        y: isNil(value) ? null : yAxis.scale(value),
        value,
        payload: entry
      };
    }
    return {
      x: isNil(value) ? null : xAxis.scale(value),
      y: getCateCoordinateOfLine({
        axis: yAxis,
        ticks: yAxisTicks,
        bandSize,
        entry,
        index
      }),
      value,
      payload: entry
    };
  });
  return _objectSpread({
    points,
    layout
  }, offset);
});
var LineChart = generateCategoricalChart({
  chartName: "LineChart",
  GraphicalChild: Line,
  axisComponents: [{
    axisType: "xAxis",
    AxisComp: XAxis
  }, {
    axisType: "yAxis",
    AxisComp: YAxis
  }],
  formatAxisMap
});
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
const AREA_DESCRIPTIONS = {
  mind: "Are you learning, growing, and feeding your curiosity? Track books, courses, and intellectual exploration.",
  health: "Is your body being taken care of as the foundation everything else rests on?",
  spirit: "Do you feel connected to something larger than your daily to-do list?",
  creativity: "Are you making things, expressing yourself, and exploring your imagination?",
  love: "Is your most important relationship being genuinely nurtured?",
  family: "Are your family relationships getting the presence they deserve?",
  friendship: "Are your friendships being actively maintained or quietly starving?",
  community: "Are you contributing to something beyond your immediate circle?",
  career: "Are you moving toward work that feels meaningful, not just productive?",
  finance: "Are you building financial freedom, not just surviving month to month?",
  adventure: "Are you actually living — collecting experiences and memories?",
  environment: "Does your physical environment support the life you want to live?"
};
const AREA_COLORS = {
  mind: "#22d3ee",
  health: "#34d399",
  spirit: "#10b981",
  creativity: "#6ee7b7",
  love: "#f9a8d4",
  family: "#fb923c",
  friendship: "#fbbf24",
  community: "#f472b6",
  career: "#818cf8",
  finance: "#a78bfa",
  adventure: "#60a5fa",
  environment: "#38bdf8"
};
function getTier(score) {
  if (score < 4) return "low";
  if (score <= 7) return "medium";
  return "high";
}
const QUICK_ACTIONS = {
  mind: {
    low: [
      "Read for 15 minutes tonight — even a single chapter counts.",
      "Watch one documentary or educational video this week.",
      "Start a curiosity journal: write one new thing you learned today."
    ],
    medium: [
      "Explore a topic outside your comfort zone this week.",
      "Sign up for a short online course or workshop.",
      "Have one deep intellectual conversation this week."
    ],
    high: [
      "Share what you're learning with someone — teach to solidify.",
      "Start a new side project that challenges your thinking.",
      "Mentor someone who could benefit from your knowledge."
    ]
  },
  health: {
    low: [
      "Take a 20-minute walk tomorrow morning before you check your phone.",
      "Drink a full glass of water before every meal this week.",
      "Get to bed 30 minutes earlier tonight — just once."
    ],
    medium: [
      "Add one more workout session to your week.",
      "Improve the quality of two meals this week.",
      "Check in on your sleep schedule — is it consistent?"
    ],
    high: [
      "Your body baseline is strong. Now optimize recovery.",
      "Consider tracking HRV or adding a rest day if you've been pushing hard.",
      "Share your routine with someone who's struggling — it helps both of you."
    ]
  },
  spirit: {
    low: [
      "Sit in silence for 5 minutes tomorrow morning — no phone.",
      "Write down one thing that felt genuinely meaningful this week.",
      "Take a short walk in nature and just notice what's around you."
    ],
    medium: [
      "Start or resume a meditation practice — even 10 minutes.",
      "Reflect on whether your daily actions match your stated values.",
      "Do one thing this week purely because it fills you up, not because it's useful."
    ],
    high: [
      "Deepen your practice — explore a new form of reflection or ritual.",
      "Share a moment of meaning with someone close to you.",
      "Revisit your core values and see if anything needs updating."
    ]
  },
  creativity: {
    low: [
      "Spend 30 minutes on a creative project you've been avoiding.",
      "Try something new: sketch, write, cook a new recipe, or play music.",
      "Give yourself permission to make something imperfect today."
    ],
    medium: [
      "Block 2 hours this week specifically for creative work.",
      "Finish something you started — even a rough draft counts.",
      "Show your work to one person whose opinion you trust."
    ],
    high: [
      "Start a bigger, bolder creative project.",
      "Collaborate with someone whose style is different from yours.",
      "Submit, publish, or exhibit something you've made."
    ]
  },
  love: {
    low: [
      "Send one thoughtful message to your partner today — specific and genuine.",
      "Plan one small, intentional gesture for this week.",
      "Have a real conversation — no screens, no distractions, 30 minutes."
    ],
    medium: [
      "Plan a date or quality time together in the next 7 days.",
      "Ask your partner one meaningful question this week.",
      "Express appreciation for something specific they've done recently."
    ],
    high: [
      "Plan something meaningful you've both been talking about.",
      "Celebrate how far you've come together.",
      "Deepen your connection by sharing a new experience together."
    ]
  },
  family: {
    low: [
      "Call or message one family member today — just to check in.",
      "Schedule one family activity in the next two weeks.",
      "Send a voice note to someone in your family who you've been meaning to reach."
    ],
    medium: [
      "Plan one quality time moment with family this week.",
      "Be fully present for one family meal — no phone at the table.",
      "Write a short note of appreciation to a family member."
    ],
    high: [
      "Create a new family ritual or tradition.",
      "Plan a meaningful trip or experience together.",
      "Document a family memory — photo book, video, or written story."
    ]
  },
  friendship: {
    low: [
      "Send a voice note to a close friend you haven't spoken to in a while.",
      "Reply to that message you've been putting off.",
      "Suggest a time to catch up — a call, walk, or coffee."
    ],
    medium: [
      "Schedule a dedicated hangout in the next 2 weeks.",
      "Reach out to one friend who's been on your mind.",
      "Be the one who makes the plan — don't wait for others."
    ],
    high: [
      "Deepen a friendship that's been mostly surface-level lately.",
      "Host something — a dinner, a gathering, a walk.",
      "Introduce two friends who should know each other."
    ]
  },
  community: {
    low: [
      "Volunteer for one hour somewhere local this week.",
      "Make one small contribution — donation, kind act, or mentoring moment.",
      "Look into one local group or cause that aligns with your values."
    ],
    medium: [
      "Commit to a recurring volunteer role or community involvement.",
      "Mentor someone who could use your experience.",
      "Show up for something bigger than yourself this week."
    ],
    high: [
      "Lead or organize something for your community.",
      "Find a cause that could use your specific skills.",
      "Inspire someone else to get involved — your actions are contagious."
    ]
  },
  career: {
    low: [
      "Identify one task that actually moves your mission forward this week — not just busy work.",
      "Have an honest conversation about your direction with someone you trust.",
      "Block 30 minutes to think about where you want to be in 12 months."
    ],
    medium: [
      "Work on one meaningful skill this week.",
      "Have a career conversation with a mentor or peer.",
      "Evaluate whether your current work is aligned with your long-term mission."
    ],
    high: [
      "Take on a project that stretches your capabilities.",
      "Share your expertise publicly — write, speak, or teach.",
      "Set a bold career goal for the next 90 days."
    ]
  },
  finance: {
    low: [
      "Review your spending from the last 30 days — just look, no judgment.",
      "Identify one subscription you no longer need.",
      "Set up even a small automatic savings transfer if you haven't yet."
    ],
    medium: [
      "Set a specific savings goal with a deadline.",
      "Audit your biggest spending categories and identify one to reduce.",
      "Calculate your current savings rate — knowing is the first step."
    ],
    high: [
      "Review your investment strategy or savings trajectory.",
      "Set a new financial goal that feels ambitious but reachable.",
      "Automate something you've been doing manually."
    ]
  },
  adventure: {
    low: [
      "Try a restaurant or cuisine you've never had before this week.",
      "Take a completely different route somewhere you go regularly.",
      "Say yes to the next social invitation you'd normally decline."
    ],
    medium: [
      "Book a day trip within 2 hours of home for next weekend.",
      "Plan one new experience for this month — something you've never done.",
      "Explore one neighborhood or part of your city you've overlooked."
    ],
    high: [
      "Plan a trip that genuinely excites you — somewhere new.",
      "Try something that scares you a little (in a good way).",
      "Document your adventures — they're worth remembering."
    ]
  },
  environment: {
    low: [
      "Identify one thing in your physical space that's been quietly bothering you — fix it.",
      "Declutter one drawer, shelf, or corner today.",
      "Add one small thing that brings you joy to your workspace."
    ],
    medium: [
      "Do a full desk or workspace reset this weekend.",
      "Invest in one upgrade that would make your environment more supportive.",
      "Remove three things from your space that no longer serve you."
    ],
    high: [
      "Design a space that matches the version of yourself you're becoming.",
      "Create a dedicated area for rest, creativity, or focus.",
      "Share your environment tips — your standards raise others' too."
    ]
  }
};
function getQuickActions(areaId, score) {
  var _a;
  const tier = getTier(score);
  const actions = (_a = QUICK_ACTIONS[areaId]) == null ? void 0 : _a[tier];
  return actions ?? [];
}
function ProgressRing({ score, color, size = 96 }) {
  const r = (size - 12) / 2;
  const circumference = 2 * Math.PI * r;
  const pct = score / 10;
  const offset = circumference * (1 - pct);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative flex items-center justify-center",
      style: { width: size, height: size },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            width: size,
            height: size,
            style: { transform: "rotate(-90deg)" },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: size / 2,
                  cy: size / 2,
                  r,
                  fill: "none",
                  stroke: `${color}22`,
                  strokeWidth: 6
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.circle,
                {
                  cx: size / 2,
                  cy: size / 2,
                  r,
                  fill: "none",
                  stroke: color,
                  strokeWidth: 6,
                  strokeLinecap: "round",
                  strokeDasharray: circumference,
                  initial: { strokeDashoffset: circumference },
                  animate: { strokeDashoffset: offset },
                  transition: { duration: 1.2, ease: "easeOut" }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-display text-2xl font-bold tabular-nums",
              style: { color },
              children: score
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground/50 uppercase tracking-widest", children: "/ 10" })
        ] })
      ]
    }
  );
}
function TrendChart({ data, color }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 90, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data, margin: { top: 8, right: 4, bottom: 4, left: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { domain: [0, 10], hide: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Tooltip,
      {
        contentStyle: {
          background: "oklch(var(--popover))",
          border: "1px solid oklch(var(--border))",
          borderRadius: 8,
          fontSize: 11,
          color: "oklch(var(--foreground))"
        },
        formatter: (v) => [`${v}`, "Score"],
        labelFormatter: (label) => label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Line,
      {
        type: "monotone",
        dataKey: "score",
        stroke: color,
        strokeWidth: 2,
        dot: false,
        activeDot: { r: 4, fill: color }
      }
    )
  ] }) });
}
function LifeAreaDetail() {
  var _a;
  const { areaId } = useParams({ from: "/protected/area/$areaId" });
  const navigate = useNavigate();
  const ariaMood = useAppStore((s) => s.ariaMood);
  const { areas, updateAreaScore, isLoading, isUpdating } = useLifeAreas();
  const { data: insights = [], isLoading: insightsLoading } = useAriaInsights(
    areaId
  );
  const { data: goals = [] } = useLifeAreaGoals();
  const { data: logs = [], isLoading: logsLoading } = useQuickLogs(
    areaId
  );
  const { data: history = [] } = useLifeAreaHistory(
    areaId,
    BigInt(Date.now() - 30 * 24 * 60 * 60 * 1e3) * 1000000n
  );
  const setGoal = useSetLifeAreaGoal();
  const meta = LIFE_AREAS.find((a) => a.id === areaId);
  const area = areas.find((a) => a.id === areaId);
  const color = AREA_COLORS[areaId] ?? "#818cf8";
  const score = (area == null ? void 0 : area.score) ?? 0;
  const currentGoal = goals.find((g) => g.areaId === areaId);
  const [targetScore, setTargetScore] = reactExports.useState(
    currentGoal ? Number(currentGoal.targetScore) : 8
  );
  const [intention, setIntention] = reactExports.useState((currentGoal == null ? void 0 : currentGoal.intention) ?? "");
  const [goalSaved, setGoalSaved] = reactExports.useState(false);
  const trendData = reactExports.useMemo(() => {
    const now = Date.now();
    const days30 = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now - i * 24 * 60 * 60 * 1e3);
      const label = d.toLocaleDateString(void 0, {
        month: "short",
        day: "numeric"
      });
      days30.push({ day: label, score: 0 });
    }
    for (const entry of history) {
      const ts = Number(entry.timestamp / 1000000n);
      const daysAgo = Math.floor((now - ts) / (24 * 60 * 60 * 1e3));
      const idx = 29 - daysAgo;
      if (idx >= 0 && idx < 30) {
        days30[idx].score = Number(entry.score);
      }
    }
    let last = score;
    for (let i = days30.length - 1; i >= 0; i--) {
      if (days30[i].score > 0) {
        last = days30[i].score;
        break;
      }
    }
    return days30.map((d) => ({ ...d, score: d.score > 0 ? d.score : last }));
  }, [history, score]);
  const handleSaveGoal = () => {
    setGoal.mutate(
      {
        areaId,
        targetScore: BigInt(targetScore),
        intention
      },
      {
        onSuccess: () => {
          setGoalSaved(true);
          setTimeout(() => setGoalSaved(false), 2e3);
        }
      }
    );
  };
  const quickActions = getQuickActions(areaId, score);
  const description = AREA_DESCRIPTIONS[areaId] ?? "";
  if (!meta) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "p-6 text-center text-muted-foreground",
        "data-ocid": "area.not_found",
        children: "Area not found."
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "px-4 md:px-6 py-6 max-w-3xl mx-auto space-y-5",
      "data-ocid": "area.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => navigate({ to: "/wheel" }),
            className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth",
            "data-ocid": "area.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              "Life Wheel"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "card-elevated p-6",
            initial: { opacity: 0, y: 14 },
            animate: { opacity: 1, y: 0 },
            "data-ocid": "area.header_card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-24 h-24 rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressRing, { score, color, size: 96 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: meta.emoji }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: meta.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[10px] uppercase tracking-[0.12em] border-0 px-2 py-0.5",
                      style: { color, background: `${color}18` },
                      children: [
                        meta.layer,
                        " world"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: description }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 w-full h-1.5 bg-muted/30 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "h-full rounded-full",
                    style: { background: color },
                    initial: { width: 0 },
                    animate: { width: `${score / 10 * 100}%` },
                    transition: { duration: 1.1, ease: "easeOut" }
                  }
                ) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "card-elevated p-5 space-y-4",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.08 },
            "data-ocid": "area.rate_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5" }),
                "Adjust Score"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "w-10 h-10 rounded-xl",
                    onClick: () => updateAreaScore(areaId, Math.max(0, score - 1)),
                    disabled: isUpdating || score <= 0,
                    "data-ocid": "area.score_decrease_button",
                    "aria-label": "Decrease score",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "font-display text-3xl font-bold tabular-nums w-12 text-center",
                    style: { color },
                    children: isLoading ? "—" : score
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "w-10 h-10 rounded-xl",
                    onClick: () => updateAreaScore(areaId, Math.min(10, score + 1)),
                    disabled: isUpdating || score >= 10,
                    "data-ocid": "area.score_increase_button",
                    "aria-label": "Increase score",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/50", children: "out of 10" }),
                isUpdating && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs text-muted-foreground/60 ml-2",
                    "data-ocid": "area.loading_state",
                    children: "Saving…"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 flex-wrap", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => updateAreaScore(areaId, n),
                  disabled: isUpdating,
                  className: cn(
                    "w-9 h-9 rounded-xl text-sm font-semibold transition-smooth border",
                    score === n ? "border-transparent text-white" : "bg-muted/20 text-muted-foreground hover:bg-muted/50 border-border/30"
                  ),
                  style: score === n ? { background: color } : {},
                  "data-ocid": `area.score_button.${n}`,
                  "aria-label": `Set score to ${n}`,
                  children: n
                },
                n
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "card-elevated p-5 space-y-3",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.12 },
            "data-ocid": "area.trend_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50", children: "30-Day Trend" }),
              history.length === 0 && !isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm text-muted-foreground/50 py-3 text-center",
                  "data-ocid": "area.trend_empty_state",
                  children: "Log your score a few times to see your trend here."
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendChart, { data: trendData, color })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.section,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.16 },
            className: "space-y-3",
            "data-ocid": "area.insights_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50", children: "ARIA's Insight" }),
              insightsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-2xl" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                ARIAInsightCard,
                {
                  text: ((_a = insights[0]) == null ? void 0 : _a.text) ?? `I'm watching this area for you. As you log and rate ${meta.label.toLowerCase()}, I'll start noticing patterns and sharing what I see.`,
                  mood: ariaMood,
                  timestamp: insights[0] ? new Date(Number(insights[0].timestamp / 1000000n)) : void 0
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "card-elevated p-5 space-y-4",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 },
            "data-ocid": "area.quick_actions",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 text-accent/60" }),
                "Suggested Actions",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[9px] ml-1 px-1.5 py-0 border-accent/30 text-accent/70",
                    children: getTier(score) === "low" ? "Level Up" : getTier(score) === "medium" ? "Keep Going" : "Sustain"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: quickActions.map((action, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-start gap-3 text-sm text-foreground/80 leading-relaxed",
                  "data-ocid": `area.action.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0",
                        style: { background: color }
                      }
                    ),
                    action
                  ]
                },
                action.slice(0, 30)
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "card-elevated p-5 space-y-4",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.24 },
            "data-ocid": "area.goal_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-3.5 h-3.5" }),
                "30-Day Goal"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Target Score" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-display text-lg font-bold tabular-nums",
                      style: { color },
                      children: targetScore
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "range",
                    min: 0,
                    max: 10,
                    step: 1,
                    value: targetScore,
                    onChange: (e) => setTargetScore(Number(e.target.value)),
                    className: "w-full h-1.5 rounded-full appearance-none bg-muted/30 cursor-pointer",
                    style: {
                      accentColor: color
                    },
                    "data-ocid": "area.target_score_slider",
                    "aria-label": "Target score"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between text-[10px] text-muted-foreground/40", children: [0, 2, 4, 6, 8, 10].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: n }, n)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: `intention-${areaId}`,
                    className: "text-xs text-muted-foreground/60",
                    children: "30-day intention"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: `intention-${areaId}`,
                    placeholder: `What will you do for your ${meta.label.toLowerCase()} this month?`,
                    value: intention,
                    onChange: (e) => setIntention(e.target.value),
                    className: "bg-muted/20 border-border/30 text-sm",
                    "data-ocid": "area.intention_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleSaveGoal,
                  disabled: setGoal.isPending,
                  className: "w-full gap-2",
                  style: { background: color, color: "#fff" },
                  "data-ocid": "area.save_goal_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
                    goalSaved ? "Goal Saved ✓" : setGoal.isPending ? "Saving…" : "Save Goal"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "card-elevated p-5 space-y-3",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.28 },
            "data-ocid": "area.history_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50", children: "Recent Logs" }),
              logsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-xl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-xl" })
              ] }) : logs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "text-sm text-muted-foreground/50 py-6 text-center",
                  "data-ocid": "area.logs_empty_state",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No logs yet. Add quick logs from the dashboard." })
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: logs.slice(0, 8).map((log, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-start gap-3 py-2.5 px-3 rounded-xl bg-muted/15",
                  "data-ocid": `area.log_item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0",
                        style: { background: color }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 leading-snug", children: log.text }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/40 mt-0.5", children: new Date(
                        Number(log.timestamp / 1000000n)
                      ).toLocaleDateString(void 0, {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      }) })
                    ] })
                  ]
                },
                Number(log.id)
              )) })
            ]
          }
        )
      ]
    }
  );
}
export {
  LifeAreaDetail as default
};
