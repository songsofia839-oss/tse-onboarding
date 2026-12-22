import { model, Schema } from "mongoose";

import type { InferSchemaType } from "mongoose";

const userSchema = new Schema({
  name: { type: String, required: true },
  profilePictureUrl: { type: String },
  // Note that dateCreated has type Date, which is MongoDB's recommended format
  // for storing dates (as opposed to, say, strings or numbers--see
  // https://www.mongodb.com/developer/products/mongodb/bson-data-types-date/).
  // When we send a Task object in the JSON body of an API response, the date
  // will automatically get "serialized" into a standard date string.
  dateCreated: { type: Date, required: true },
});

type User = InferSchemaType<typeof userSchema>;

export default model<User>("User", userSchema);
