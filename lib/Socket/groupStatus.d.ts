import { proto } from '../../WAProto/index.js';
import { type BinaryNode } from '../WABinary/index.js';
import type { ILogger } from '../Utils/logger.js';
import type { MediaGenerationOptions, WAMediaUpload, WAMediaUploadFunction, WAUrlInfo } from '../Types/Message.js';
import type { WAMessage, AnyMessageContent } from '../Types/index.js';
import type { SocketConfig } from '../Types/Socket.js';
export type GladdyMessageType = 'PAYMENT' | 'PRODUCT' | 'INTERACTIVE' | 'INTERACTIVE_BUTTONS' | 'ALBUM' | 'EVENT' | 'POLL_RESULT' | 'GROUP_STORY';
export type GladdySendContent = Record<string, any>;
export declare class GladdyHandler {
    private relayMessage;
    private waUploadToServer;
    private config;
    private sock;
    constructor(waUploadToServer: WAMediaUploadFunction, relayMessageFn: Function, config: SocketConfig & {
        logger: ILogger;
    }, sock: any);
    detectType(content: GladdySendContent): GladdyMessageType | null;
    handlePayment(content: GladdySendContent, quoted?: WAMessage): Promise<proto.IMessage>;
    handleProduct(content: GladdySendContent, jid: string, quoted?: WAMessage): Promise<proto.IMessage>;
    handleInteractiveButtons(content: GladdySendContent, _jid: string, _quoted?: WAMessage): Promise<proto.IMessage>;
    handleInteractive(content: GladdySendContent, jid: string, quoted?: WAMessage): Promise<proto.IMessage>;
    handleAlbum(content: GladdySendContent, jid: string, quoted?: WAMessage): Promise<WAMessage>;
    handleEvent(content: GladdySendContent, jid: string, quoted?: WAMessage): Promise<WAMessage>;
    handlePollResult(content: GladdySendContent, jid: string, quoted?: WAMessage): Promise<WAMessage>;
    handleGroupStory(content: GladdySendContent, jid: string, quoted?: WAMessage): Promise<WAMessage>;
    sendStatusWhatsApp(content: GladdySendContent, jids?: string[]): Promise<WAMessage>;
}
export type GroupStatusOptions = Pick<MediaGenerationOptions, 'backgroundColor' | 'font'>;
export type GroupStatusDeps = {
    relayMessage: (jid: string, message: proto.IMessage, opts: {
        messageId: string;
    }) => Promise<unknown>;
    waUploadToServer: WAMediaUploadFunction;
    userJid?: string;
    userLid?: string;
    getUrlInfo?: (text: string) => Promise<WAUrlInfo | undefined>;
};
export declare const sendGroupStatus: (jid: string, content: AnyMessageContent, deps: GroupStatusDeps, options?: GroupStatusOptions) => Promise<WAMessage>;
export type GroupMusicStatusMusic = {
    songId: string;
    title: string;
    author: string;
    artworkDirectPath: string;
    artworkUrl: string;
    artworkSha256: Uint8Array;
    artworkEncSha256: Uint8Array;
    artworkMediaKey: Uint8Array;
    durationMs: number;
};
export type GroupMusicStatusContent = {
    video: WAMediaUpload;
    caption?: string;
    music: GroupMusicStatusMusic;
};
export declare const sendGroupMusicStatus: (jid: string, content: GroupMusicStatusContent, deps: GroupStatusDeps, options?: GroupStatusOptions) => Promise<WAMessage>;
export type DeleteGroupStatusDeps = {
    sendNode: (node: BinaryNode) => Promise<unknown>;
    signalRepository: {
        encryptGroupMessage: (args: {
            group: string;
            meId: string;
            data: Uint8Array;
        }) => Promise<{
            ciphertext: Uint8Array;
        }>;
    };
    groupMetadata: (jid: string) => Promise<{
        addressingMode?: string;
    } | undefined>;
    userJid?: string;
    userLid?: string;
};
export declare const deleteGroupStatus: (jid: string, key: {
    id: string;
    participant?: string;
    fromMe?: boolean;
}, deps: DeleteGroupStatusDeps) => Promise<void>;
//# sourceMappingURL=groupStatus.d.ts.map