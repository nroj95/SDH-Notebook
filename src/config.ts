// maximum amount of pages per app (D-pad up/down flips through them)
export const MaxPages: number = 8;

// debounce delay of refreshes
export const RefreshWait: number = 500;

// throttle wait of FocusChangeEvents
export const FocusChangeEventWait: number = 500;

// how long L2 must be held to clear the page (ms)
export const ClearHoldTime: number = 1000;

// a press shorter than this is a tap on a footer hint (touch), not a real button press (ms)
export const TapMaxDuration: number = 50;

// button numbers from SteamClient.Input.RegisterForControllerInputMessages (measured on the
// Legion Go S; these raw events also arrive in touch mode, unlike Steam's focus events)
// (Steam's own GAMEPAD_BUTTON_* numbering: A 0, B 1, X 2, Y 3, L2 28, R2 29, L1 30, R1 31)
export const RawButtonX: number = 2;
export const RawButtonL1: number = 30;
export const RawButtonR1: number = 31;
export const RawButtonL2: number = 28;
export const RawButtonUp: number = 20;
export const RawButtonDown: number = 21;
export const RawButtonLeft: number = 22;
export const RawButtonRight: number = 23;
export const RawButtonY: number = 3;

// width of the canvas pen stroke
export const CanvasStrokeWidth: number = 4;

// width of the canvas eraser
export const CanvasEraserWidth: number = 16;

// color of the pen
export const CanvasStrokeColor: string = "white";

// footer hint colors (text and L1 glyph) for the tool in use, as #rrggbb
export const PencilColor: string = "#59bf40";
export const EraserColor: string = "#ff5a5a";

// background color of the canvas
export const CanvasBackgroundColor: string = "transparent";
