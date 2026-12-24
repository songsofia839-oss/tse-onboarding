import { get, handleAPIError } from "src/api/requests";

import type { APIResult } from "src/api/requests";

export type User = {
  _id: string;
  name: string;
  profilePictureUrl?: string;
  dateCreated: Date;
};

type UserJSON = {
  _id: string;
  name: string;
  profilePictureUrl?: string;
  dateCreated: string;
};

function parseUser(user: UserJSON): User {
  return {
    ...user,
    dateCreated: new Date(user.dateCreated),
  };
}

export async function getUser(id: string): Promise<APIResult<User>> {
  try {
    const response = await get(`/api/user/${id}`);
    const json = (await response.json()) as UserJSON;

    return {
      success: true,
      data: parseUser(json),
    };
  } catch (error) {
    return handleAPIError(error);
  }
}
