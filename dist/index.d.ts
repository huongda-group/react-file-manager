import { CSSProperties } from 'react';
import { default as default_2 } from 'react';
import { ReactElement } from 'react';

export declare const FileManager: React.FC<FileManagerProps>;

export declare interface FileManagerColumn {
    id: string;
    title: default_2.ReactNode;
    width?: number;
    minWidth?: number;
    maxWidth?: number;
    sortable?: boolean;
    render?: (file: IFile, context: {
        index: number;
        selected: boolean;
    }) => default_2.ReactNode;
}

declare interface FileManagerProps {
    files: IFile[];
    columns?: FileManagerColumn[];
    onUpload?: (file: File) => Promise<any>;
    isLoading?: boolean;
    onCreateFolder?: (name: string, parent: IFile | null) => void;
    onFileUploading?: (file: File, parent: IFile | null) => any;
    onFileUploaded?: (response: any) => void;
    onCut?: (files: IFile[]) => void;
    onCopy?: (files: IFile[]) => void;
    onPaste?: (files: IFile[], destination: IFile | null, operation: "move" | "copy") => void;
    onRename?: (file: IFile, newName: string, parentPath?: string) => void;
    onDownload?: (files: IFile[]) => void;
    onDelete?: (files: IFile[], trash: boolean) => void;
    onCompress?: (files: IFile[], name: string, callback: (result: ICallbackResult) => void) => void;
    onDecompress?: (files: IFile[], destinationPath: string, callback: (result: ICallbackResult) => void) => void;
    onChmod?: (files: IFile[], permissions: string) => void;
    onLayoutChange?: (layout: LayoutType) => void;
    onRefresh?: () => void;
    onFileOpen?: (file: IFile) => void;
    onFolderChange?: (path: string) => void;
    onSelectionChange?: (files: IFile[]) => void;
    onError?: (error: any) => void;
    layout?: "grid" | "list";
    enableFilePreview?: boolean;
    maxFileSize?: number;
    filePreviewPath?: string;
    acceptedFileTypes?: string;
    height?: string | number;
    width?: string | number;
    initialPath?: string;
    filePreviewComponent?: (file: IFile) => ReactElement;
    primaryColor?: string;
    fontFamily?: string;
    language?: string;
    permissions?: IPermissions;
    collapsibleNav?: boolean;
    defaultNavExpanded?: boolean;
    className?: string;
    style?: CSSProperties;
    formatDate?: (date: string | number | Date) => string;
    theme?: "light" | "dark";
    trash?: boolean;
}

declare interface ICallbackResult {
    status: boolean;
    message: string;
}

export declare interface IFile {
    _id: string;
    name: string;
    isDirectory: boolean;
    path: string;
    updatedAt: string;
    size?: number;
    permissions?: string;
    trash?: boolean;
    [key: string]: any;
}

export declare interface IFolder extends IFile {
    isDirectory: true;
}

declare interface IPermissions {
    create?: boolean;
    upload?: boolean;
    move?: boolean;
    copy?: boolean;
    rename?: boolean;
    download?: boolean;
    delete?: boolean;
    chmod?: boolean;
    compress?: boolean;
    decompress?: boolean;
}

declare type LayoutType = "grid" | "list";

export { }
