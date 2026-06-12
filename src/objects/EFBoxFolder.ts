import type { EFBoxFile } from "./EFBoxFile";

export class EFBoxFolder {
  folderId: string | undefined;
  name: string | undefined;
  parentFolder: EFBoxFolder | null | undefined;
  folders: EFBoxFolder[] | undefined;
  files: EFBoxFile[] | undefined;

  constructor(
    folderId: string,
    name: string,
    parentFolder: EFBoxFolder | null,
    folders: EFBoxFolder[],
    files: EFBoxFile[],
  ) {
    this.folderId = folderId;
    this.name = name;
    this.parentFolder = parentFolder;
    this.folders = folders;
    this.files = files;
  }
}
