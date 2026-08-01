import { EFBoxFile } from "../objects/EFBoxFile";
import type { FileType } from "../objects/enums/FileType";
import { BASEURL } from "./Vars";

const BASE_FILE_URL = BASEURL + "/file";

const UPLOAD_FILE_URL = BASE_FILE_URL + "/upload?parentID=";

const DOWNLOAD_FILE_URL = BASE_FILE_URL + "/download?fileID=";

const DELETE_FILE_URL = BASE_FILE_URL + "/delete?fileID=";

const CHANGE_FILE_NAME_URL = BASE_FILE_URL + "/change-name"; //needs to be completed in function

export async function uploadFile(
  parentId: string,
  file: File,
  fileName: string,
  type: FileType,
) {
  const formData = new FormData();
  formData.append("file", file, fileName);
  formData.append("fileType", type);

  try {
    const response = await fetch(`${UPLOAD_FILE_URL}${parentId}`, {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const json = await response.json();
    const file = new EFBoxFile(json.fileID, json.filename, json.parentFolder);
    return { success: true, error: "", file: file };
  } catch (e: any) {
    return { success: false, error: e.message, file: null };
  }
}

export async function deleteFile(fileId: string) {
  try {
    const response = await fetch(`${DELETE_FILE_URL}${fileId}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    return { success: true, message: await response.text() };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function changeFileName(fileId: string, newName: string) {
  try {
    const response = await fetch(
      `${CHANGE_FILE_NAME_URL}?fileID=${fileId}&newName=${newName}`,
      {
        method: "PUT",
        credentials: "include",
      },
    );

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const json = await response.json();
    const file = new EFBoxFile(json.fileID, json.filename, json.parentFolder);
    return { success: true, error: "", file: file };
  } catch (e: any) {
    return { success: false, error: e.message, file: null };
  }
}

export async function downloadFile(fileId: string) {
  try {
    const response = await fetch(`${DOWNLOAD_FILE_URL}${fileId}`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const blob = await response.blob();
    return { success: true, error: "", blob: blob };
  } catch (e: any) {
    return { success: false, error: e.message, blob: null };
  }
}
