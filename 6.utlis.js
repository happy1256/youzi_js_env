//整理 by youzi_spider
// 导入必要window环境
my_origin_log = console.log;
window = globalThis
window = global
window.self = window
window.globalThis = window
window.parent = window
window.top = window
// 引入工具函数需要模块
Cryptojs = require('crypto-js')
JSEncrypt = require("jsencrypt");
require('./5.setting.js')
// 构造器严格模式校验
CONSTRUCTOR_TOKEN = "youzi_token";
const keys = [
    "Object",
    "Function",
    "Array",
    "Number",
    "parseFloat",
    "parseInt",
    "Infinity",
    "NaN",
    "undefined",
    "Boolean",
    "String",
    "Symbol",
    "Date",
    "Promise",
    "RegExp",
    "Error",
    "AggregateError",
    "EvalError",
    "RangeError",
    "ReferenceError",
    "SyntaxError",
    "TypeError",
    "URIError",
    "globalThis",
    "JSON",
    "Math",
    "Intl",
    "ArrayBuffer",
    "Atomics",
    "Uint8Array",
    "Int8Array",
    "Uint16Array",
    "Int16Array",
    "Uint32Array",
    "Int32Array",
    "BigUint64Array",
    "BigInt64Array",
    "Uint8ClampedArray",
    "Float32Array",
    "Float64Array",
    "DataView",
    "Map",
    "BigInt",
    "Set",
    "WeakMap",
    "WeakSet",
    "Proxy",
    "Reflect",
    "FinalizationRegistry",
    "WeakRef",
    "decodeURI",
    "decodeURIComponent",
    "encodeURI",
    "encodeURIComponent",
    "escape",
    "unescape",
    "eval",
    "isFinite",
    "isNaN",
    "console",
    "Option",
    "Image",
    "Audio",
    "webkitURL",
    "webkitRTCPeerConnection",
    "webkitMediaStream",
    "WebKitMutationObserver",
    "WebKitCSSMatrix",
    "XSLTProcessor",
    "XPathResult",
    "XPathExpression",
    "XPathEvaluator",
    "XMLSerializer",
    "XMLHttpRequestUpload",
    "XMLHttpRequestEventTarget",
    "XMLHttpRequest",
    "XMLDocument",
    "WritableStreamDefaultWriter",
    "WritableStreamDefaultController",
    "WritableStream",
    "Worker",
    "WindowControlsOverlayGeometryChangeEvent",
    "WindowControlsOverlay",
    "Window",
    "WheelEvent",
    "WebSocket",
    "WebGLVertexArrayObject",
    "WebGLUniformLocation",
    "WebGLTransformFeedback",
    "WebGLTexture",
    "WebGLSync",
    "WebGLShaderPrecisionFormat",
    "WebGLShader",
    "WebGLSampler",
    "WebGLRenderingContext",
    "WebGLRenderbuffer",
    "WebGLQuery",
    "WebGLProgram",
    "WebGLObject",
    "WebGLFramebuffer",
    "WebGLContextEvent",
    "WebGLBuffer",
    "WebGLActiveInfo",
    "WebGL2RenderingContext",
    "WaveShaperNode",
    "VisualViewport",
    "VisibilityStateEntry",
    "VirtualKeyboardGeometryChangeEvent",
    "ViewTransitionTypeSet",
    "ViewTransition",
    "ViewTimeline",
    "VideoPlaybackQuality",
    "VideoFrame",
    "VideoColorSpace",
    "ValidityState",
    "VTTCue",
    "UserActivation",
    "URLSearchParams",
    "URLPattern",
    "URL",
    "UIEvent",
    "TrustedTypePolicyFactory",
    "TrustedTypePolicy",
    "TrustedScriptURL",
    "TrustedScript",
    "TrustedHTML",
    "TreeWalker",
    "TransitionEvent",
    "TransformStreamDefaultController",
    "TransformStream",
    "TrackEvent",
    "TouchList",
    "TouchEvent",
    "Touch",
    "ToggleEvent",
    "TimeRanges",
    "TextUpdateEvent",
    "TextTrackList",
    "TextTrackCueList",
    "TextTrackCue",
    "TextTrack",
    "TextMetrics",
    "TextFormatUpdateEvent",
    "TextFormat",
    "TextEvent",
    "TextEncoderStream",
    "TextEncoder",
    "TextDecoderStream",
    "TextDecoder",
    "Text",
    "TaskSignal",
    "TaskPriorityChangeEvent",
    "TaskController",
    "TaskAttributionTiming",
    "SyncManager",
    "SubmitEvent",
    "StyleSheetList",
    "StyleSheet",
    "StylePropertyMapReadOnly",
    "StylePropertyMap",
    "StorageEvent",
    "Storage",
    "StereoPannerNode",
    "StaticRange",
    "SourceBufferList",
    "SourceBuffer",
    "ShadowRoot",
    "Selection",
    "SecurityPolicyViolationEvent",
    "ScrollTimeline",
    "ScriptProcessorNode",
    "ScreenOrientation",
    "Screen",
    "Scheduling",
    "Scheduler",
    "SVGViewElement",
    "SVGUseElement",
    "SVGUnitTypes",
    "SVGTransformList",
    "SVGTransform",
    "SVGTitleElement",
    "SVGTextPositioningElement",
    "SVGTextPathElement",
    "SVGTextElement",
    "SVGTextContentElement",
    "SVGTSpanElement",
    "SVGSymbolElement",
    "SVGSwitchElement",
    "SVGStyleElement",
    "SVGStringList",
    "SVGStopElement",
    "SVGSetElement",
    "SVGScriptElement",
    "SVGSVGElement",
    "SVGRectElement",
    "SVGRect",
    "SVGRadialGradientElement",
    "SVGPreserveAspectRatio",
    "SVGPolylineElement",
    "SVGPolygonElement",
    "SVGPointList",
    "SVGPoint",
    "SVGPatternElement",
    "SVGPathElement",
    "SVGNumberList",
    "SVGNumber",
    "SVGMetadataElement",
    "SVGMatrix",
    "SVGMaskElement",
    "SVGMarkerElement",
    "SVGMPathElement",
    "SVGLinearGradientElement",
    "SVGLineElement",
    "SVGLengthList",
    "SVGLength",
    "SVGImageElement",
    "SVGGraphicsElement",
    "SVGGradientElement",
    "SVGGeometryElement",
    "SVGGElement",
    "SVGForeignObjectElement",
    "SVGFilterElement",
    "SVGFETurbulenceElement",
    "SVGFETileElement",
    "SVGFESpotLightElement",
    "SVGFESpecularLightingElement",
    "SVGFEPointLightElement",
    "SVGFEOffsetElement",
    "SVGFEMorphologyElement",
    "SVGFEMergeNodeElement",
    "SVGFEMergeElement",
    "SVGFEImageElement",
    "SVGFEGaussianBlurElement",
    "SVGFEFuncRElement",
    "SVGFEFuncGElement",
    "SVGFEFuncBElement",
    "SVGFEFuncAElement",
    "SVGFEFloodElement",
    "SVGFEDropShadowElement",
    "SVGFEDistantLightElement",
    "SVGFEDisplacementMapElement",
    "SVGFEDiffuseLightingElement",
    "SVGFEConvolveMatrixElement",
    "SVGFECompositeElement",
    "SVGFEComponentTransferElement",
    "SVGFEColorMatrixElement",
    "SVGFEBlendElement",
    "SVGEllipseElement",
    "SVGElement",
    "SVGDescElement",
    "SVGDefsElement",
    "SVGComponentTransferFunctionElement",
    "SVGClipPathElement",
    "SVGCircleElement",
    "SVGAnimationElement",
    "SVGAnimatedTransformList",
    "SVGAnimatedString",
    "SVGAnimatedRect",
    "SVGAnimatedPreserveAspectRatio",
    "SVGAnimatedNumberList",
    "SVGAnimatedNumber",
    "SVGAnimatedLengthList",
    "SVGAnimatedLength",
    "SVGAnimatedInteger",
    "SVGAnimatedEnumeration",
    "SVGAnimatedBoolean",
    "SVGAnimatedAngle",
    "SVGAnimateTransformElement",
    "SVGAnimateMotionElement",
    "SVGAnimateElement",
    "SVGAngle",
    "SVGAElement",
    "Response",
    "ResizeObserverSize",
    "ResizeObserverEntry",
    "ResizeObserver",
    "Request",
    "ReportingObserver",
    "ReportBody",
    "ReadableStreamDefaultReader",
    "ReadableStreamDefaultController",
    "ReadableStreamBYOBRequest",
    "ReadableStreamBYOBReader",
    "ReadableStream",
    "ReadableByteStreamController",
    "Range",
    "RadioNodeList",
    "RTCTrackEvent",
    "RTCStatsReport",
    "RTCSessionDescription",
    "RTCSctpTransport",
    "RTCRtpTransceiver",
    "RTCRtpSender",
    "RTCRtpReceiver",
    "RTCPeerConnectionIceEvent",
    "RTCPeerConnectionIceErrorEvent",
    "RTCPeerConnection",
    "RTCIceTransport",
    "RTCIceCandidate",
    "RTCErrorEvent",
    "RTCError",
    "RTCEncodedVideoFrame",
    "RTCEncodedAudioFrame",
    "RTCDtlsTransport",
    "RTCDataChannelEvent",
    "RTCDTMFToneChangeEvent",
    "RTCDTMFSender",
    "RTCCertificate",
    "PromiseRejectionEvent",
    "ProgressEvent",
    "Profiler",
    "ProcessingInstruction",
    "PopStateEvent",
    "PointerEvent",
    "PluginArray",
    "Plugin",
    "PictureInPictureWindow",
    "PictureInPictureEvent",
    "PeriodicWave",
    "PerformanceTiming",
    "PerformanceServerTiming",
    "PerformanceScriptTiming",
    "PerformanceResourceTiming",
    "PerformancePaintTiming",
    "PerformanceObserverEntryList",
    "PerformanceObserver",
    "PerformanceNavigationTiming",
    "PerformanceNavigation",
    "PerformanceMeasure",
    "PerformanceMark",
    "PerformanceLongTaskTiming",
    "PerformanceLongAnimationFrameTiming",
    "PerformanceEventTiming",
    "PerformanceEntry",
    "PerformanceElementTiming",
    "Performance",
    "Path2D",
    "PannerNode",
    "PageTransitionEvent",
    "OverconstrainedError",
    "OscillatorNode",
    "OffscreenCanvasRenderingContext2D",
    "OffscreenCanvas",
    "OfflineAudioContext",
    "OfflineAudioCompletionEvent",
    "NodeList",
    "NodeIterator",
    "NodeFilter",
    "Node",
    "NetworkInformation",
    "NavigatorUAData",
    "Navigator",
    "NavigationTransition",
    "NavigationHistoryEntry",
    "NavigationDestination",
    "NavigationCurrentEntryChangeEvent",
    "Navigation",
    "NavigateEvent",
    "NamedNodeMap",
    "MutationRecord",
    "MutationObserver",
    "MouseEvent",
    "MimeTypeArray",
    "MimeType",
    "MessagePort",
    "MessageEvent",
    "MessageChannel",
    "MediaStreamTrackVideoStats",
    "MediaStreamTrackProcessor",
    "MediaStreamTrackGenerator",
    "MediaStreamTrackEvent",
    "MediaStreamTrackAudioStats",
    "MediaStreamTrack",
    "MediaStreamEvent",
    "MediaStreamAudioSourceNode",
    "MediaStreamAudioDestinationNode",
    "MediaStream",
    "MediaSourceHandle",
    "MediaSource",
    "MediaRecorder",
    "MediaQueryListEvent",
    "MediaQueryList",
    "MediaList",
    "MediaError",
    "MediaEncryptedEvent",
    "MediaElementAudioSourceNode",
    "MediaCapabilities",
    "MathMLElement",
    "Location",
    "LayoutShiftAttribution",
    "LayoutShift",
    "LargestContentfulPaint",
    "KeyframeEffect",
    "KeyboardEvent",
    "IntersectionObserverEntry",
    "IntersectionObserver",
    "InputEvent",
    "InputDeviceInfo",
    "InputDeviceCapabilities",
    "Ink",
    "ImageData",
    "ImageCapture",
    "ImageBitmapRenderingContext",
    "ImageBitmap",
    "IdleDeadline",
    "IIRFilterNode",
    "IDBVersionChangeEvent",
    "IDBTransaction",
    "IDBRequest",
    "IDBOpenDBRequest",
    "IDBObjectStore",
    "IDBKeyRange",
    "IDBIndex",
    "IDBFactory",
    "IDBDatabase",
    "IDBCursorWithValue",
    "IDBCursor",
    "History",
    "HighlightRegistry",
    "Highlight",
    "Headers",
    "HashChangeEvent",
    "HTMLVideoElement",
    "HTMLUnknownElement",
    "HTMLUListElement",
    "HTMLTrackElement",
    "HTMLTitleElement",
    "HTMLTimeElement",
    "HTMLTextAreaElement",
    "HTMLTemplateElement",
    "HTMLTableSectionElement",
    "HTMLTableRowElement",
    "HTMLTableElement",
    "HTMLTableColElement",
    "HTMLTableCellElement",
    "HTMLTableCaptionElement",
    "HTMLStyleElement",
    "HTMLSpanElement",
    "HTMLSourceElement",
    "HTMLSlotElement",
    "HTMLSelectElement",
    "HTMLScriptElement",
    "HTMLQuoteElement",
    "HTMLProgressElement",
    "HTMLPreElement",
    "HTMLPictureElement",
    "HTMLParamElement",
    "HTMLParagraphElement",
    "HTMLOutputElement",
    "HTMLOptionsCollection",
    "HTMLOptionElement",
    "HTMLOptGroupElement",
    "HTMLObjectElement",
    "HTMLOListElement",
    "HTMLModElement",
    "HTMLMeterElement",
    "HTMLMetaElement",
    "HTMLMenuElement",
    "HTMLMediaElement",
    "HTMLMarqueeElement",
    "HTMLMapElement",
    "HTMLLinkElement",
    "HTMLLegendElement",
    "HTMLLabelElement",
    "HTMLLIElement",
    "HTMLInputElement",
    "HTMLImageElement",
    "HTMLIFrameElement",
    "HTMLHtmlElement",
    "HTMLHeadingElement",
    "HTMLHeadElement",
    "HTMLHRElement",
    "HTMLFrameSetElement",
    "HTMLFrameElement",
    "HTMLFormElement",
    "HTMLFormControlsCollection",
    "HTMLFontElement",
    "HTMLFieldSetElement",
    "HTMLEmbedElement",
    "HTMLElement",
    "HTMLDocument",
    "HTMLDivElement",
    "HTMLDirectoryElement",
    "HTMLDialogElement",
    "HTMLDetailsElement",
    "HTMLDataListElement",
    "HTMLDataElement",
    "HTMLDListElement",
    "HTMLCollection",
    "HTMLCanvasElement",
    "HTMLButtonElement",
    "HTMLBodyElement",
    "HTMLBaseElement",
    "HTMLBRElement",
    "HTMLAudioElement",
    "HTMLAreaElement",
    "HTMLAnchorElement",
    "HTMLAllCollection",
    "GeolocationPositionError",
    "GeolocationPosition",
    "GeolocationCoordinates",
    "Geolocation",
    "GamepadHapticActuator",
    "GamepadEvent",
    "GamepadButton",
    "Gamepad",
    "GainNode",
    "FormDataEvent",
    "FormData",
    "FontFaceSetLoadEvent",
    "FontFace",
    "FocusEvent",
    "FileReader",
    "FileList",
    "File",
    "FeaturePolicy",
    "External",
    "EventTarget",
    "EventSource",
    "EventCounts",
    "Event",
    "ErrorEvent",
    "EncodedVideoChunk",
    "EncodedAudioChunk",
    "ElementInternals",
    "Element",
    "EditContext",
    "DynamicsCompressorNode",
    "DragEvent",
    "DocumentType",
    "DocumentTimeline",
    "DocumentFragment",
    "Document",
    "DelegatedInkTrailPresenter",
    "DelayNode",
    "DecompressionStream",
    "DataTransferItemList",
    "DataTransferItem",
    "DataTransfer",
    "DOMTokenList",
    "DOMStringMap",
    "DOMStringList",
    "DOMRectReadOnly",
    "DOMRectList",
    "DOMRect",
    "DOMQuad",
    "DOMPointReadOnly",
    "DOMPoint",
    "DOMParser",
    "DOMMatrixReadOnly",
    "DOMMatrix",
    "DOMImplementation",
    "DOMException",
    "DOMError",
    "CustomStateSet",
    "CustomEvent",
    "CustomElementRegistry",
    "Crypto",
    "CountQueuingStrategy",
    "ConvolverNode",
    "ContentVisibilityAutoStateChangeEvent",
    "ConstantSourceNode",
    "CompressionStream",
    "CompositionEvent",
    "Comment",
    "CloseWatcher",
    "CloseEvent",
    "ClipboardEvent",
    "CharacterData",
    "CharacterBoundsUpdateEvent",
    "ChannelSplitterNode",
    "ChannelMergerNode",
    "CanvasRenderingContext2D",
    "CanvasPattern",
    "CanvasGradient",
    "CanvasCaptureMediaStreamTrack",
    "CSSVariableReferenceValue",
    "CSSUnparsedValue",
    "CSSUnitValue",
    "CSSTranslate",
    "CSSTransition",
    "CSSTransformValue",
    "CSSTransformComponent",
    "CSSSupportsRule",
    "CSSStyleValue",
    "CSSStyleSheet",
    "CSSStyleRule",
    "CSSStyleDeclaration",
    "CSSStartingStyleRule",
    "CSSSkewY",
    "CSSSkewX",
    "CSSSkew",
    "CSSScopeRule",
    "CSSScale",
    "CSSRuleList",
    "CSSRule",
    "CSSRotate",
    "CSSPropertyRule",
    "CSSPositionValue",
    "CSSPositionTryRule",
    "CSSPositionTryDescriptors",
    "CSSPerspective",
    "CSSPageRule",
    "CSSNumericValue",
    "CSSNumericArray",
    "CSSNestedDeclarations",
    "CSSNamespaceRule",
    "CSSMediaRule",
    "CSSMatrixComponent",
    "CSSMathValue",
    "CSSMathSum",
    "CSSMathProduct",
    "CSSMathNegate",
    "CSSMathMin",
    "CSSMathMax",
    "CSSMathInvert",
    "CSSMathClamp",
    "CSSLayerStatementRule",
    "CSSLayerBlockRule",
    "CSSKeywordValue",
    "CSSKeyframesRule",
    "CSSKeyframeRule",
    "CSSImportRule",
    "CSSImageValue",
    "CSSGroupingRule",
    "CSSFontPaletteValuesRule",
    "CSSFontFaceRule",
    "CSSCounterStyleRule",
    "CSSContainerRule",
    "CSSConditionRule",
    "CSSAnimation",
    "CSS",
    "CSPViolationReportBody",
    "CDATASection",
    "ByteLengthQueuingStrategy",
    "BrowserCaptureMediaStreamTrack",
    "BroadcastChannel",
    "BlobEvent",
    "Blob",
    "BiquadFilterNode",
    "BeforeUnloadEvent",
    "BeforeInstallPromptEvent",
    "BaseAudioContext",
    "BarProp",
    "AudioWorkletNode",
    "AudioSinkInfo",
    "AudioScheduledSourceNode",
    "AudioProcessingEvent",
    "AudioParamMap",
    "AudioParam",
    "AudioNode",
    "AudioListener",
    "AudioDestinationNode",
    "AudioData",
    "AudioContext",
    "AudioBufferSourceNode",
    "AudioBuffer",
    "Attr",
    "AnimationTimeline",
    "AnimationPlaybackEvent",
    "AnimationEvent",
    "AnimationEffect",
    "Animation",
    "AnalyserNode",
    "AbstractRange",
    "AbortSignal",
    "AbortController",
    "window",
    "self",
    "document",
    "name",
    "location",
    "customElements",
    "history",
    "navigation",
    "locationbar",
    "menubar",
    "personalbar",
    "scrollbars",
    "statusbar",
    "toolbar",
    "status",
    "closed",
    "frames",
    "length",
    "top",
    "opener",
    "parent",
    "frameElement",
    "navigator",
    "origin",
    "external",
    "screen",
    "innerWidth",
    "innerHeight",
    "scrollX",
    "pageXOffset",
    "scrollY",
    "pageYOffset",
    "visualViewport",
    "screenX",
    "screenY",
    "outerWidth",
    "outerHeight",
    "devicePixelRatio",
    "event",
    "clientInformation",
    "offscreenBuffering",
    "screenLeft",
    "screenTop",
    "styleMedia",
    "onsearch",
    "trustedTypes",
    "performance",
    "onappinstalled",
    "onbeforeinstallprompt",
    "crypto",
    "indexedDB",
    "sessionStorage",
    "localStorage",
    "onbeforexrselect",
    "onabort",
    "onbeforeinput",
    "onbeforematch",
    "onbeforetoggle",
    "onblur",
    "oncancel",
    "oncanplay",
    "oncanplaythrough",
    "onchange",
    "onclick",
    "onclose",
    "oncontentvisibilityautostatechange",
    "oncontextlost",
    "oncontextmenu",
    "oncontextrestored",
    "oncuechange",
    "ondblclick",
    "ondrag",
    "ondragend",
    "ondragenter",
    "ondragleave",
    "ondragover",
    "ondragstart",
    "ondrop",
    "ondurationchange",
    "onemptied",
    "onended",
    "onerror",
    "onfocus",
    "onformdata",
    "oninput",
    "oninvalid",
    "onkeydown",
    "onkeypress",
    "onkeyup",
    "onload",
    "onloadeddata",
    "onloadedmetadata",
    "onloadstart",
    "onmousedown",
    "onmouseenter",
    "onmouseleave",
    "onmousemove",
    "onmouseout",
    "onmouseover",
    "onmouseup",
    "onmousewheel",
    "onpause",
    "onplay",
    "onplaying",
    "onprogress",
    "onratechange",
    "onreset",
    "onresize",
    "onscroll",
    "onsecuritypolicyviolation",
    "onseeked",
    "onseeking",
    "onselect",
    "onslotchange",
    "onstalled",
    "onsubmit",
    "onsuspend",
    "ontimeupdate",
    "ontoggle",
    "onvolumechange",
    "onwaiting",
    "onwebkitanimationend",
    "onwebkitanimationiteration",
    "onwebkitanimationstart",
    "onwebkittransitionend",
    "onwheel",
    "onauxclick",
    "ongotpointercapture",
    "onlostpointercapture",
    "onpointerdown",
    "onpointermove",
    "onpointerrawupdate",
    "onpointerup",
    "onpointercancel",
    "onpointerover",
    "onpointerout",
    "onpointerenter",
    "onpointerleave",
    "onselectstart",
    "onselectionchange",
    "onanimationend",
    "onanimationiteration",
    "onanimationstart",
    "ontransitionrun",
    "ontransitionstart",
    "ontransitionend",
    "ontransitioncancel",
    "onafterprint",
    "onbeforeprint",
    "onbeforeunload",
    "onhashchange",
    "onlanguagechange",
    "onmessage",
    "onmessageerror",
    "onoffline",
    "ononline",
    "onpagehide",
    "onpageshow",
    "onpopstate",
    "onrejectionhandled",
    "onstorage",
    "onunhandledrejection",
    "onunload",
    "isSecureContext",
    "crossOriginIsolated",
    "scheduler",
    "alert",
    "atob",
    "blur",
    "btoa",
    "cancelAnimationFrame",
    "cancelIdleCallback",
    "captureEvents",
    "clearInterval",
    "clearTimeout",
    "close",
    "confirm",
    "createImageBitmap",
    "fetch",
    "find",
    "focus",
    "getComputedStyle",
    "getSelection",
    "matchMedia",
    "moveBy",
    "moveTo",
    "open",
    "postMessage",
    "print",
    "prompt",
    "queueMicrotask",
    "releaseEvents",
    "reportError",
    "requestAnimationFrame",
    "requestIdleCallback",
    "resizeBy",
    "resizeTo",
    "scroll",
    "scrollBy",
    "scrollTo",
    "setInterval",
    "setTimeout",
    "stop",
    "structuredClone",
    "webkitCancelAnimationFrame",
    "webkitRequestAnimationFrame",
    "Iterator",
    "chrome",
    "WebAssembly",
    "caches",
    "cookieStore",
    "ondevicemotion",
    "ondeviceorientation",
    "ondeviceorientationabsolute",
    "launchQueue",
    "sharedStorage",
    "documentPictureInPicture",
    "AICreateMonitor",
    "AbsoluteOrientationSensor",
    "Accelerometer",
    "AudioDecoder",
    "AudioEncoder",
    "AudioWorklet",
    "BatteryManager",
    "Cache",
    "CacheStorage",
    "Clipboard",
    "ClipboardItem",
    "CookieChangeEvent",
    "CookieStore",
    "CookieStoreManager",
    "Credential",
    "CredentialsContainer",
    "CryptoKey",
    "DeviceMotionEvent",
    "DeviceMotionEventAcceleration",
    "DeviceMotionEventRotationRate",
    "DeviceOrientationEvent",
    "FederatedCredential",
    "GPU",
    "GPUAdapter",
    "GPUAdapterInfo",
    "GPUBindGroup",
    "GPUBindGroupLayout",
    "GPUBuffer",
    "GPUBufferUsage",
    "GPUCanvasContext",
    "GPUColorWrite",
    "GPUCommandBuffer",
    "GPUCommandEncoder",
    "GPUCompilationInfo",
    "GPUCompilationMessage",
    "GPUComputePassEncoder",
    "GPUComputePipeline",
    "GPUDevice",
    "GPUDeviceLostInfo",
    "GPUError",
    "GPUExternalTexture",
    "GPUInternalError",
    "GPUMapMode",
    "GPUOutOfMemoryError",
    "GPUPipelineError",
    "GPUPipelineLayout",
    "GPUQuerySet",
    "GPUQueue",
    "GPURenderBundle",
    "GPURenderBundleEncoder",
    "GPURenderPassEncoder",
    "GPURenderPipeline",
    "GPUSampler",
    "GPUShaderModule",
    "GPUShaderStage",
    "GPUSupportedFeatures",
    "GPUSupportedLimits",
    "GPUTexture",
    "GPUTextureUsage",
    "GPUTextureView",
    "GPUUncapturedErrorEvent",
    "GPUValidationError",
    "GravitySensor",
    "Gyroscope",
    "IdleDetector",
    "ImageDecoder",
    "ImageTrack",
    "ImageTrackList",
    "Keyboard",
    "KeyboardLayoutMap",
    "LinearAccelerationSensor",
    "MIDIAccess",
    "MIDIConnectionEvent",
    "MIDIInput",
    "MIDIInputMap",
    "MIDIMessageEvent",
    "MIDIOutput",
    "MIDIOutputMap",
    "MIDIPort",
    "MediaDeviceInfo",
    "MediaDevices",
    "MediaKeyMessageEvent",
    "MediaKeySession",
    "MediaKeyStatusMap",
    "MediaKeySystemAccess",
    "MediaKeys",
    "NavigationPreloadManager",
    "NavigatorManagedData",
    "OrientationSensor",
    "PasswordCredential",
    "ProtectedAudience",
    "RelativeOrientationSensor",
    "ScreenDetailed",
    "ScreenDetails",
    "Sensor",
    "SensorErrorEvent",
    "ServiceWorker",
    "ServiceWorkerContainer",
    "ServiceWorkerRegistration",
    "StorageManager",
    "SubtleCrypto",
    "VideoDecoder",
    "VideoEncoder",
    "VirtualKeyboard",
    "WGSLLanguageFeatures",
    "WebTransport",
    "WebTransportBidirectionalStream",
    "WebTransportDatagramDuplexStream",
    "WebTransportError",
    "Worklet",
    "XRDOMOverlayState",
    "XRLayer",
    "XRWebGLBinding",
    "AuthenticatorAssertionResponse",
    "AuthenticatorAttestationResponse",
    "AuthenticatorResponse",
    "PublicKeyCredential",
    "Bluetooth",
    "BluetoothCharacteristicProperties",
    "BluetoothDevice",
    "BluetoothRemoteGATTCharacteristic",
    "BluetoothRemoteGATTDescriptor",
    "BluetoothRemoteGATTServer",
    "BluetoothRemoteGATTService",
    "CaptureController",
    "DevicePosture",
    "DocumentPictureInPicture",
    "EyeDropper",
    "FileSystemDirectoryHandle",
    "FileSystemFileHandle",
    "FileSystemHandle",
    "FileSystemWritableFileStream",
    "FileSystemObserver",
    "FontData",
    "FragmentDirective",
    "HID",
    "HIDConnectionEvent",
    "HIDDevice",
    "HIDInputReportEvent",
    "IdentityCredential",
    "IdentityProvider",
    "IdentityCredentialError",
    "LaunchParams",
    "LaunchQueue",
    "Lock",
    "LockManager",
    "NavigatorLogin",
    "NotRestoredReasonDetails",
    "NotRestoredReasons",
    "OTPCredential",
    "PaymentAddress",
    "PaymentRequest",
    "PaymentRequestUpdateEvent",
    "PaymentResponse",
    "PaymentManager",
    "PaymentMethodChangeEvent",
    "Presentation",
    "PresentationAvailability",
    "PresentationConnection",
    "PresentationConnectionAvailableEvent",
    "PresentationConnectionCloseEvent",
    "PresentationConnectionList",
    "PresentationReceiver",
    "PresentationRequest",
    "PressureObserver",
    "PressureRecord",
    "Serial",
    "SerialPort",
    "StorageBucket",
    "StorageBucketManager",
    "USB",
    "USBAlternateInterface",
    "USBConfiguration",
    "USBConnectionEvent",
    "USBDevice",
    "USBEndpoint",
    "USBInTransferResult",
    "USBInterface",
    "USBIsochronousInTransferPacket",
    "USBIsochronousInTransferResult",
    "USBIsochronousOutTransferPacket",
    "USBIsochronousOutTransferResult",
    "USBOutTransferResult",
    "WakeLock",
    "WakeLockSentinel",
    "XRAnchor",
    "XRAnchorSet",
    "XRBoundedReferenceSpace",
    "XRCPUDepthInformation",
    "XRCamera",
    "XRDepthInformation",
    "XRFrame",
    "XRHitTestResult",
    "XRHitTestSource",
    "XRInputSource",
    "XRInputSourceArray",
    "XRInputSourceEvent",
    "XRInputSourcesChangeEvent",
    "XRLightEstimate",
    "XRLightProbe",
    "XRPose",
    "XRRay",
    "XRReferenceSpace",
    "XRReferenceSpaceEvent",
    "XRRenderState",
    "XRRigidTransform",
    "XRSession",
    "XRSessionEvent",
    "XRSpace",
    "XRSystem",
    "XRTransientInputHitTestResult",
    "XRTransientInputHitTestSource",
    "XRView",
    "XRViewerPose",
    "XRViewport",
    "XRWebGLDepthInformation",
    "XRWebGLLayer",
    "XRHand",
    "XRJointPose",
    "XRJointSpace",
    "getScreenDetails",
    "queryLocalFonts",
    "showDirectoryPicker",
    "showOpenFilePicker",
    "showSaveFilePicker",
    "originAgentCluster",
    "onpageswap",
    "onpagereveal",
    "credentialless",
    "fence",
    "speechSynthesis",
    "onscrollend",
    "onscrollsnapchange",
    "onscrollsnapchanging",
    "BackgroundFetchManager",
    "BackgroundFetchRecord",
    "BackgroundFetchRegistration",
    "BluetoothUUID",
    "CSSMarginRule",
    "CSSViewTransitionRule",
    "CaretPosition",
    "ChapterInformation",
    "CropTarget",
    "DocumentPictureInPictureEvent",
    "Fence",
    "FencedFrameConfig",
    "HTMLFencedFrameElement",
    "MediaMetadata",
    "MediaSession",
    "NavigationActivation",
    "Notification",
    "PageRevealEvent",
    "PageSwapEvent",
    "PeriodicSyncManager",
    "PermissionStatus",
    "Permissions",
    "PushManager",
    "PushSubscription",
    "PushSubscriptionOptions",
    "RTCDataChannel",
    "RemotePlayback",
    "RestrictionTarget",
    "SharedStorage",
    "SharedStorageWorklet",
    "SharedWorker",
    "SnapEvent",
    "SpeechSynthesis",
    "SpeechSynthesisErrorEvent",
    "SpeechSynthesisEvent",
    "SpeechSynthesisUtterance",
    "SpeechSynthesisVoice",
    "WebSocketError",
    "WebSocketStream",
    "webkitSpeechGrammar",
    "webkitSpeechGrammarList",
    "webkitSpeechRecognition",
    "webkitSpeechRecognitionError",
    "webkitSpeechRecognitionEvent",
    "webkitRequestFileSystem",
    "webkitResolveLocalFileSystemURL",
    "PC_ITEM_CONFIG",
    "dra",
    "customPointEvent",
    "_risk_xhr",
    "__intercept__fetch__",
    "atobFill",
    "riskHandlerUtil",
    "ParamsSign",
    "__core-js_shared__",
    "regeneratorRuntime",
    "callbackName",
    "ajaxCount",
    "__JDWEBSIGNHELPER_$DATA__",
    "PSign",
    "SHA256",
    "bp_bizid",
    "_0x26e2b7",
    "_riskFpMode",
    "jdtRiskContext",
    "collectConfig",
    "jdtRiskUtil",
    "jdtRiskEncryptUtil",
    "JdtRiskFingerPrint",
    "jdtRiskCookieManager",
    "jdtLocalStorageManager",
    "jdtRiskStorageManager",
    "TDEnvCollector",
    "__getTkResult",
    "_0x37f5",
    "__callbackWrapper",
    "reportLog",
    "_0x1d73",
    "_globalState",
    "getJsToken",
    "getJdEid",
    "pageConfig",
    "is_sort_black_list",
    "jump_mobile",
    "apiHost",
    "commonAppId",
    "preloadArray",
    "seajsConfig",
    "login",
    "regist",
    "createCookie",
    "readCookie",
    "addToFavorite",
    "TrimPath",
    "$",
    "jQuery",
    "seajs",
    "define",
    "EventEmitterPcItem",
    "itemEventBus",
    "listenTabVisibileReport",
    "totouchbate",
    "hashTag",
    "href",
    "_0x3db2",
    "_0x3575",
    "ParamsSignMain"
];
// toString 保护列表
const native_methods = new Set([
    'Object', 'Function', 'Array', 'String', 'Promise', 'Map', 'Set', 'JSON', 'Math', 'createElement', 'getElementById', 'querySelector', 'addEventListener', 'Window', 'Location', 'Navigator', 'setTimeout', 'fetch', 'log', 'push', 'map', 'join', 'keys', 'values', 'assign', 'call', 'apply', 'bind', 'substring','DeviceMotionEvent','DeviceOrientationEvent'
]);
// 删除全局变量
delete root;
delete __filename;
delete __dirname;
// delete Buffer;   // 删除这个会让express 报错

// 调用日志
function logCall(name, ...args) {
    if (!IS_LOG)
        return
    console.log(`<< ${name} >> 接受的参数 ==> :`, ...args);
}

!(() => {
    // 处理循环引用的辅助函数
    function safeStringify(obj) {
        const seen = new WeakSet();
        return JSON.stringify(obj, (key, val) => {
            if (val != null && typeof val == "object") {
                if (seen.has(val)) {
                    return "[Circular]";
                }
                seen.add(val);
            }
            return val;
        });
    }

    // 日志函数
    logToConsole = function () {
        if (!IS_LOG)
            return
        const args = Array.from(arguments);

        // 使用安全的 stringify 来处理循环引用
        let logStr;
        try {
            logStr = safeStringify(args);
        } catch (e) {
            // 如果仍然失败，使用简化的方式显示
            const simplifiedArgs = args.map(arg => {
                if (typeof arg === 'object' && arg !== null) {
                    return '[Object with circular references]';
                }
                return arg;
            });
            logStr = JSON.stringify(simplifiedArgs);
        }

        for(const filter of LOG_FILTER){
            if(logStr.includes(filter)){
                return
            }
        }
        return my_origin_log(...arguments)
    }

    // 保存原始的 Object.prototype.toString 和 Function.prototype.toString 方法
    const originalToString = Object.prototype.toString;
    const originalFunctionToString = Function.prototype.toString;

    // 修改 Object.prototype.toString 方法
    Object.prototype.toString = function () {
        const v = this;
        const standardResult = originalToString.call(v);
        if (standardResult === '[object global]') {
            return '[object Window]';
        }
        return standardResult;
    };

    //修改 Function.prototype.toString 方法
    Function.prototype.toString = function () {
        const v = this;
        const functionName = v.name || '';
        if (functionName && native_methods.has(functionName)) {
            return `function ${functionName}() { [native code] }`;
        }
        return originalFunctionToString.call(v);
    };
})();

// === 监控函数 ===
watch = function (obj, name) {
    if (!IS_PROXY)
        return obj
    return new Proxy(obj, {
        get(target, p, receiver) {
            // 1. 获取实际值
            var val = Reflect.get(...arguments);

            // 2. 过滤掉不需要监控的属性（白名单）
            if (name && (p === "Math" || p === "Symbol" || p === "Proxy" || p === "Promise" || p === "Array" || p === "isNaN" || p === "encodeURI" || p === "Uint8Array" || p.toString().indexOf("Symbol(") != -1 || p === "_element" || p.toString() === "[object Object]")) {
                return val;
            }

            // 3. 日志逻辑
            if (IS_LOG && (!IS_ONLY_LOG_UNDEFINED || val === undefined)) {
                // === 格式化显示内容 ===
                let displayVal = val;

                if (typeof val === 'string') {
                    // 如果是字符串且超长，进行截断
                    if (val.length > MAX_LOG_LEN) {
                        displayVal = `"${val.substring(0, MAX_LOG_LEN)}..." (total: ${val.length})`;
                    }
                } else if (typeof val === 'function') {
                    // 如果是函数，只显示函数名或标记
                    return val
                    // displayVal = `[Function: ${val.name || 'anonymous'}]`;
                } else if (typeof val === 'object' && val !== null) {
                    // 如果是对象或数组，显示摘要而不是具体内容
                    if (Array.isArray(val)) {
                        displayVal = `[Array(${val.length})]`; // 显示数组长度
                    } else {
                        displayVal = '[Object]'; // 或者是 Object.prototype.toString.call(val)
                    }
                }
                // 数字、布尔值、undefined、null 保持原样显示
                logToConsole(`对象 ${name}.${p} 取值=>`, displayVal);
            }
            return val;
        },
        set(target, p, value, receiver) {
            var val = Reflect.set(...arguments)
            if (IS_LOG && IS_LOG_SETTING && typeof value === 'function') {
                logToConsole(`设置值:${name}.${p}=>function `,);
            } else {
                if (IS_LOG && IS_LOG_SETTING) {
                    logToConsole(`设置值:${name}.${p}=> `, value);
                    if (name === '环境数组' && p === '4') {
                        debugger
                    }
                }
            }
            return val
        },
        has(target, key) {
            if (IS_LOG) {
                logToConsole(`检查属性存在性: ${name}.${key.toString()}`);
            }
            return key in target;

        },
        ownKeys(target) {
            if (IS_LOG) {
                logToConsole(`ownKeys检测: ${name}`);
            }
            if (name === 'span_domtokenlist') {
                debugger
            }

            // 获取真实的 ownKeys
            const realKeys = Reflect.ownKeys(target);

            if (name === 'window') {
                if (!keys.includes('$jsDebugIsRegistered')) {
                    keys.push('$jsDebugIsRegistered');
                }
                // 合并自定义 keys 和真实的 keys，确保不遗漏任何属性（特别是 Symbol）
                const allKeys = new Set([...keys, ...realKeys]);
                return Array.from(allKeys);
            }
            if (name === 'document') {
                // 同样需要保留真实的 keys
                const docKeys = ["location"];
                const allKeys = new Set([...docKeys, ...realKeys]);
                return Array.from(allKeys);
            }
            if (name === 'window' || name === 'document') debugger;
            return realKeys;
        }
    })
}

// === 递归代理对象 ===
function deep_watch(proxy_array) {
    const log = true;       // 日志开关
    const debug = IS_ONLY_LOG_UNDEFINED_DEEP;     // debugger 开关
    const onlyUndefined = IS_DEBUG_DEEP; // 只在属性值 undefined 时打印

    for (var i = 0; i < proxy_array.length; i++) {
        const handlerStr =
            '{\n' +
            '    get: function(target, property, receiver) {\n' +
            '        let value = target[property];\n' +
            // --- 新增：原型链使用检测（开始）---
            // '        const hasOwn = Object.prototype.hasOwnProperty.call(target, property);\n' +
            // '        if (!hasOwn && property in target) {\n' +
            // '            console.log("原型链检测:true (对象: \'' + proxy_array[i] + '\', 属性:", property, ")");\n' +
            // '        }\n' +
            // --- 新增：原型链使用检测（结束）---
            (log ?
                (onlyUndefined ?
                        '        if (typeof value === "undefined") { console.log("方法:", "get", "对象:", "' + proxy_array[i] + '", "属性:", property, "值是 undefined"); }\n'
                        :
                        '        console.log("方法:", "get", "对象:", "' + proxy_array[i] + '", "属性:", property, "属性类型:", typeof property, "属性值类型:", typeof value);\n'
                )
                : '') +
            (debug ? '        if (typeof value === "undefined") { debugger; }\n' : '') +
            '        return value;\n' +
            '    },\n' +
            '    set: function(target, property, value, receiver) {\n' +
            '        let oldValue = target[property];\n' +
            (log ?
                (onlyUndefined ?
                        '        if (typeof oldValue === "undefined") { console.log("方法:", "set", "对象:", "' + proxy_array[i] + '", "属性:", property, "原值是 undefined"); }\n'
                        :
                        '        console.log("方法:", "set", "对象:", "' + proxy_array[i] + '", "属性:", property, "属性类型:", typeof property, "属性值类型:", typeof oldValue);\n'
                )
                : '') +
            (debug ? '        if (typeof oldValue === "undefined") { debugger; }\n' : '') +
            '        return Reflect.set(...arguments);\n' +
            '    }\n' +
            '}';

        eval(
            'try{\n' +
            proxy_array[i] + ';\n' +
            proxy_array[i] + ' = new Proxy(' + proxy_array[i] + ', ' + handlerStr + ')\n' +
            '}catch (e){\n' +
            proxy_array[i] + ' = {};\n' +
            proxy_array[i] + ' = new Proxy(' + proxy_array[i] + ', ' + handlerStr + ')\n' +
            '}'
        );
    }
}

// === 内置tostring保护 ===
safeFunction = (function () {
    let initialized = false;
    let myFunction_toString_symbol;

    const set_native = function set_native(func, key, value) {
        Object.defineProperty(func, key, {
            "enumerable": false,
            "configurable": true,
            "writable": true,
            "value": value
        });
    };

    return function safeFunction(func) {
        if (!initialized) {
            Function.prototype.$call = Function.prototype.call;
            const $toString = Function.toString;
            myFunction_toString_symbol = Symbol('functionToString');

            const myToString = function myToString() {
                return typeof this === 'function' && this[myFunction_toString_symbol] || $toString.$call(this);
            };

            delete Function.prototype.toString;
            set_native(Function.prototype, "toString", myToString);
            set_native(Function.prototype.toString, myFunction_toString_symbol, "function toString() { [native code] }");

            initialized = true;
        }
        // 避免重复添加
        if (!func.hasOwnProperty(myFunction_toString_symbol)) {
            set_native(func, myFunction_toString_symbol, `function ${func.name || ''}() { [native code] }`);
        }

        return func;
    };
})();

// === 创建构造函数 ===
function createConstructor(constructorName, enableStrictMode, propertiesList = [], prototypeMethods = {}, parentConstructorName = null) {
    const instancesData = {};

    // 创建有名称的构造函数
    const constructorFunction = function (element, propertySetter, validationToken) {
        // 验证逻辑
        if (enableStrictMode && !(validationToken && validationToken === CONSTRUCTOR_TOKEN)) {
            throw new Error("Illegal constructor");
        }

        if (parentConstructorName && window[parentConstructorName]) {
            window[parentConstructorName].call(this, element, null, CONSTRUCTOR_TOKEN);
        }

        if (propertySetter && typeof propertySetter === "function") {
            propertySetter(this);
        }

        const instanceProperties = element && typeof element === "object" ? {...element} : {};
        this._element = Symbol('_element');
        instancesData[this._element] = instanceProperties;

        if (element && typeof element === "object") {
            Object.keys(element).forEach(key => {
                if (!this[key]) {
                    this[key] = element[key];
                }
            });
        }
        propertiesList.forEach(prop => {
            if (prop.name && 'value' in prop) {
                // 如果指定了 targetClass，则尝试在指定的类上设置属性
                let targetPrototype = constructorFunction.prototype;

                if (prop.targetClass && window[prop.targetClass]) {
                    targetPrototype = window[prop.targetClass].prototype;
                }

                Object.defineProperty(targetPrototype, prop.name, {
                    value: prop.value,
                    writable: prop.writable !== undefined ? prop.writable : false,
                    enumerable: prop.enumerable !== undefined ? prop.enumerable : true,
                    configurable: prop.configurable !== undefined ? prop.configurable : true
                });
            }
        });
    };

    // 设置函数名
    Object.defineProperty(constructorFunction, 'name', {
        value: constructorName,
        writable: false,
        enumerable: false,
        configurable: true
    });

    // 设置继承关系
    if (parentConstructorName && window[parentConstructorName]) {
        constructorFunction.prototype = Object.create(window[parentConstructorName].prototype);
        constructorFunction.prototype.constructor = constructorFunction;
        Object.setPrototypeOf(constructorFunction, window[parentConstructorName]);
    }

    // 设置toStringTag
    Object.defineProperty(constructorFunction.prototype, Symbol.toStringTag, {
        value: constructorName,
        writable: false,
        enumerable: false,
        configurable: true
    });

    // 添加原型方法
    Object.keys(prototypeMethods).forEach(methodName => {
        Object.defineProperty(constructorFunction.prototype, methodName, {
            value: prototypeMethods[methodName],
            writable: true,
            enumerable: true,   //大部分的方法都是可枚举的，但是为了安全起见，这里设置为true
            configurable: true
        });
        if (typeof constructorFunction.prototype[methodName] === "function") {
            safeFunction(constructorFunction.prototype[methodName]);
        }
    });

    // 保护构造函数
    safeFunction(constructorFunction);

    // 将构造函数挂载到全局对象
    window[constructorName] = constructorFunction;

    return constructorFunction;
}

// === 通用挂载工具 ===
function injectProperties(targetProto, dataObj, instanceName) {
    for (const key in dataObj) {
        Object.defineProperty(targetProto, key, {
            get: function () {
                // 【深度模拟关键】
                // 检查调用者 this 是否是正确的实例
                // 只有当 this 是 Navigator 的实例时，才返回数据
                // 否则抛出 TypeError: Illegal invocation (浏览器原生行为)
                if (this[Symbol.toStringTag] !== instanceName) {
                    throw new TypeError("Illegal invocation");
                }
                return dataObj[key];
            },
            set: undefined, // 绝大多数浏览器指纹属性是只读的
            enumerable: true,
            configurable: true
        });
    }
}

// === 获取SHA256加密 ===
function get_my_SHA256(info) {
    return Cryptojs.SHA256(info).toString();
}

// === bash64编码 ===
function get_my_BASE64(info) {
    return Cryptojs.enc.Base64.stringify(Cryptojs.enc.Utf8.parse(info));
}

// === 获取MD5加密 ===
function get_my_MD5(info) {
    return Cryptojs.MD5(info).toString();
}

// === RSA加密 ===
function get_my_RSA(text,publicKey) {
    //获取对象
    jsencrypt = new JSEncrypt();
    jsencrypt.setPublicKey(publicKey);
    //加密
    return jsencrypt.encrypt(text);
}

// === AES加密 ===
function get_my_AES(key,data,iv){
    var key_parse = Cryptojs.enc.Utf8.parse(key);
    var data_parse = Cryptojs.enc.Utf8.parse(data);
    var iv_parse = Cryptojs.enc.Utf8.parse(iv);

    encrypted=Cryptojs.AES.encrypt(
        data_parse,key_parse,{
        iv:iv_parse,
        mode:Cryptojs.mode.CBC,
        padding:Cryptojs.pad.Pkcs7});
    return encrypted.toString()
}

// === 用window 挂载===
window.watch = watch
window.createConstructor = createConstructor
window.injectProperties = injectProperties
window.logToConsole = logToConsole
window.logCall = logCall
window.get_my_SHA256 = get_my_SHA256
window.deep_watch = deep_watch
window.get_my_BASE64 = get_my_BASE64;
window.get_my_MD5 = get_my_MD5;
window.get_my_RSA = get_my_RSA;
window.get_my_AES = get_my_AES;

// === 暴露全局对象 ===
module.exports = {
    window,
};