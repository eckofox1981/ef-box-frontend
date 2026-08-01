import type { EFBoxFile } from "./EFBoxFile";

export class EFBoxFolder {
  folderId: string | undefined;
  name: string | undefined;
  parentFolderId: string | undefined;
  folders: EFBoxFolder[] | undefined;
  files: EFBoxFile[] | undefined;

  constructor(
    folderId: string,
    name: string,
    parentFolderId: string | undefined,
    folders: EFBoxFolder[],
    files: EFBoxFile[],
  ) {
    this.folderId = folderId;
    this.name = name;
    this.parentFolderId = parentFolderId;
    this.folders = folders;
    this.files = files;
  }
}

export class SearchResponse {
  folders: EFBoxFolder[];
  files: EFBoxFile[];

  constructor(folders: EFBoxFolder[], files: EFBoxFile[]) {
    this.folders = folders;
    this.files = files;
  }
}
