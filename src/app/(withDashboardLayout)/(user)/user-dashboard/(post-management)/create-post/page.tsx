import WritePostPage from "@/src/app/(WithCommonLayout)/(home)/write/_component/WritePostPage";

const CreatePost = () => {
  return (
    <section>
      <WritePostPage redirect="/user-dashboard/my-posts"/>
    </section>
  );
};

export default CreatePost;