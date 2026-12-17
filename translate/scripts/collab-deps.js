// translate/index.html が使う共同編集用ライブラリ。npm run vendor で translate/vendor/ にまとめる
export * as Y from "yjs";
export { WebrtcProvider } from "y-webrtc";
export { default as qrcode } from "qrcode-generator";
