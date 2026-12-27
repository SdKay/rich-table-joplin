// Only so the official API declarations can be type-checked here; the real class is Joplin's.
export type MessageListenerCallback = (message: any) => Promise<any> | void;
export default class Plugin {}
