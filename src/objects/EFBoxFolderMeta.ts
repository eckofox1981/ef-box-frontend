export class EFBoxFolderMeta {
  folderId: string | undefined;
  name: string | undefined;
  folders: EFBoxFolderMeta[] | undefined;
  files: Map<string, string> | undefined;

  constructor(
    folderId: string,
    name: string,
    folders: EFBoxFolderMeta[],
    files: Map<string, string>,
  ) {
    this.folderId = folderId;
    this.name = name;
    this.folders = folders;
    this.files = files;
  }
}
