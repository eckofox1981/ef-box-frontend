export class EFBoxfile {
  fileId: string;
  fileName: string;
  parentFodlerId: string;
  content: Blob | null;

  constructor(
    fileId: string,
    fileName: string,
    parentFolderId: string,
    //TODO content: Blob | null,
  ) {
    this.fileId = fileId;
    this.fileName = fileName;
    this.parentFodlerId = parentFolderId;
    this.content = null;
  }
}
