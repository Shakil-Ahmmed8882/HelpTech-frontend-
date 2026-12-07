import { IPost } from ".";

export type PostType = {
    _id: string;
    title: string;
    images: string[];
    category: string;
  };


  export interface PostsResponse {
    data: IPost[];
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPage?: number;
  };
  }

export interface PostQueryParams {
  category?: string;
  sort?: string;
  isPremium?: boolean;
  searchTerm?: string;
}
