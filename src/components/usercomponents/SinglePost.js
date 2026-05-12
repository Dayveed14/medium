import UserNav from "./UserNav";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaRegComment } from "react-icons/fa";
import { PiHandsClappingThin } from "react-icons/pi";
import { MdOutlineBookmarkAdd } from "react-icons/md";
import { HiDotsHorizontal } from "react-icons/hi";
import { GoPlay } from "react-icons/go";
import { CiSaveUp2 } from "react-icons/ci";
import Overlay from "../Overlay";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Popover from "react-bootstrap/Popover";
import { BsPencilSquare, BsTrash } from "react-icons/bs";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "../Footer";
import { LuMailPlus } from "react-icons/lu";
import { PiHandHeartLight } from "react-icons/pi";

function SinglePost() {
  const user = JSON.parse(sessionStorage.getItem("user"));
  // const [clap, setClap] = useState(null);
  const { postId } = useParams();
  const [post, setPost] = useState({});
  const navigate = useNavigate();
  const [showLoginOverlay, setShowLoginOverlay] = useState(false);
  const [showRegisterOverlay, setShowRegisterOverlay] = useState(false);
  const [showEmailSignUp, setShowEmailSignUp] = useState(false);
  const [showEmailSignIn, setShowEmailSignIn] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [totalComment, setTotalComment] = useState(0);
  const [comments, setComments] = useState([]);
  const [authorPosts, setAuthorPosts] = useState([]);

  const openLoginOverlay = () => setShowLoginOverlay(true);
  const closeLoginOverlay = () => setShowLoginOverlay(false);
  const openRegisterOverlay = () => setShowRegisterOverlay(true);
  const closeRegisterOverlay = () => setShowRegisterOverlay(false);
  const openEmailSignIn = () => setShowEmailSignIn(true);
  const closeEmailSignIn = () => setShowEmailSignIn(false);
  const openEmailSignUp = () => setShowEmailSignUp(true);
  const closeEmailSignUp = () => setShowEmailSignUp(false);
  const openCommentModal = () => setShowCommentModal(true);
  const closeCommentModal = () => setShowCommentModal(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.get(
          `https://mediunbackend-1.onrender.com/api/posts/${postId}`,
        );
        const data = await result.data.data;
        setPost(data);
        getComment(data.title);
        getAuthorPost(data.first_name);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [postId]);

  const getComment = async (postTitle) => {
    try {
      const result = await axios.get(
        `https://mediunbackend-1.onrender.com/api/comments/`,
      );

      const allComments = await result.data.data;
      const filteredComments = allComments.filter(
        (comment) => comment.title === postTitle,
      );
      setComments(filteredComments);
      setTotalComment(filteredComments.length);
    } catch (error) {
      console.log(error);
    }
  };
  const getAuthorPost = async (authorName) => {
    try {
      const result = await axios.get(
        `https://mediunbackend-1.onrender.com/api/posts/`,
      );

      const allPosts = await result.data.data;
      const filteredPosts = allPosts.filter(
        (post) => post.first_name === authorName,
      );
      setAuthorPosts(filteredPosts);
      console.log(filteredPosts);
    } catch (error) {
      console.log(error);
    }
  };
  const formatDate = (createdAt) => {
    try {
      const options = { day: "numeric", month: "short" };
      const formattedDate = new Intl.DateTimeFormat("en-US", options).format(
        new Date(createdAt),
      );
      return formattedDate;
    } catch (error) {
      return "Invalid Date";
    }
  };

  const formatTime = (createdAt) => {
    try {
      const options = {
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      };
      const formattedTime = new Intl.DateTimeFormat("en-US", options).format(
        new Date(createdAt),
      );
      return formattedTime.toLowerCase();
    } catch (error) {
      return "Invalid Time";
    }
  };
  const handleSubmitComment = async (e) => {
    e.preventDefault();

    const currentUser = JSON.parse(sessionStorage.getItem("user"));
    const { first_name, last_name } = currentUser;
    const title = post.title;

    const commentData = {
      body: commentText,
      first_name,
      last_name,
      title,
    };
    console.log(commentData);
    try {
      const response = await axios.post(
        "https://mediunbackend-1.onrender.com/api/comments/",
        commentData,
      );
      alert("comment successful");
      console.log(response.data);
    } catch (error) {
      console.error("Error submitting comment:", error);
    }
    closeCommentModal();
  };

  const deletePost = async () => {
    try {
      const response = await axios.delete(
        `https://mediunbackend-1.onrender.com/api/posts/${postId}`,
      );
      const data = response.data;
      console.log(data);
      alert("Deleted");
      navigate("/userhome");
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };
  const updateClap = async () => {
    if (user) {
      try {
        const num = post.clap + 1;
        setPost({ ...post, clap: num }); // replaces setClap(num)
        const response = await axios.put(
          `https://mediunbackend-1.onrender.com/api/posts/${postId}`,
          { ...post, clap: num },
        );
        console.log(response.data);
      } catch (error) {
        console.error(
          "Error updating claps count:",
          error.response.data.message,
        );
      }
    } else {
      setShowLoginOverlay(true);
    }
  };

  const updateUnClap = async () => {
    if (user) {
      try {
        const num = post.clap - 1;
        setPost({ ...post, clap: num }); // replaces setClap(num)
        const response = await axios.put(
          `https://mediunbackend-1.onrender.com/api/posts/${postId}`,
          { ...post, clap: num },
        );
        console.log(response.data);
      } catch (error) {
        console.error(
          "Error updating claps count:",
          error.response.data.message,
        );
      }
    } else {
      setShowLoginOverlay(true);
    }
  };
  const updateCommentClap = async (commentId) => {
    try {
      const result = await axios.get(
        `https://mediunbackend-1.onrender.com/api/comments/${commentId}`,
      );
      const updatedComment = result.data.data;
      let num = (updatedComment.clap += 1);

      // Update the comment clap count in the local state
      setComments((prevComments) =>
        prevComments.map((c) =>
          c._id === updatedComment._id ? { ...c, clap: num } : c,
        ),
      );

      const response = await axios.put(
        `https://mediunbackend-1.onrender.com/api/comments/${updatedComment._id}`,
        { clap: num },
      );
      console.log(response.data);
    } catch (error) {
      console.error("Error updating claps count:", error.response.data.message);
    }
  };

  const updateCommentUnclap = async (commentId) => {
    try {
      const result = await axios.get(
        `https://mediunbackend-1.onrender.com/api/comments/${commentId}`,
      );
      const updatedComment = result.data.data;
      let num = (updatedComment.clap -= 1);
      setComments((prevComments) =>
        prevComments.map((c) =>
          c._id === updatedComment._id ? { ...c, clap: num } : c,
        ),
      );
      const response = await axios.put(
        `https://mediunbackend-1.onrender.com/api/comments/${updatedComment._id}`,
        { clap: num },
      );
      console.log(response.data);
      console.log(response.data.data.clap);
    } catch (error) {
      console.error("Error updating claps count:", error.response.data.message);
    }
  };
  const deleteComment = async (commentId) => {
    try {
      const response = await axios.delete(
        `https://mediunbackend-1.onrender.com/api/comments/${commentId}`,
      );
      const data = response.data;
      console.log(data);
      alert("Deleted");
      navigate("/userhome");
    } catch (error) {
      console.error("Error deleting Comment:", error);
    }
  };
  return (
    <div className="post">
      <UserNav />
      <div className="singlePost">
        <div className="postHeader">
          <h1>{post.title}</h1>
        </div>
        <div className="postAuthor">
          <div className="authorImg">
            {/* <img src={post.author_img} alt="" /> */}
            <img
              src={`https://mediunbackend-1.onrender.com${post.author_img}`}
              alt=""
            />
          </div>
          <div className="author">
            <h5>{`${post.first_name} ${post.last_name}`}</h5>
            <div className="time">
              <small>{formatTime(post.createdAt)}</small>
              <p>{formatDate(post.createdAt)}</p>
            </div>
          </div>
        </div>
        <div className="interactions">
          {user ? (
            <div className="leftactions">
              <Link onClick={updateClap}>
                <PiHandsClappingThin />
                <span>{post.clap}</span>
              </Link>
              <Link onClick={openCommentModal}>
                <FaRegComment />
                <span>{totalComment}</span>
              </Link>
            </div>
          ) : (
            <div className="leftactions">
              <Link onClick={openLoginOverlay}>
                <PiHandsClappingThin />
                <span>{post.clap}</span>
              </Link>
              <Link onClick={openLoginOverlay}>
                <FaRegComment />
                <span>{totalComment}</span>
              </Link>
            </div>
          )}
          {user ? (
            <div className="rightactions">
              <Link>
                <MdOutlineBookmarkAdd />
              </Link>
              <Link>
                <GoPlay />
              </Link>
              <Link>
                <CiSaveUp2 />
              </Link>
              {user.first_name === post.first_name &&
              user.last_name === post.last_name ? (
                <OverlayTrigger
                  trigger="click"
                  placement="bottom"
                  overlay={
                    <Popover id={`popover-${post._id}`}>
                      <Popover.Body>
                        <Link
                          to={`/useredit/${post._id}`}
                          className="popover-link">
                          <BsPencilSquare /> Edit Story
                        </Link>
                        <button onClick={deletePost} className="popover-btn">
                          <BsTrash /> Delete Story
                        </button>
                        <Link onClick={updateUnClap} className="popover-link">
                          Undo Applause
                        </Link>
                      </Popover.Body>
                    </Popover>
                  }>
                  <Link>
                    <HiDotsHorizontal />
                  </Link>
                </OverlayTrigger>
              ) : (
                <OverlayTrigger
                  trigger="click"
                  placement="bottom"
                  overlay={
                    <Popover>
                      <Popover.Body>
                        <Link onClick={updateUnClap} className="popover-link">
                          Undo Applause
                        </Link>
                      </Popover.Body>
                    </Popover>
                  }>
                  <Link>
                    <HiDotsHorizontal />
                  </Link>
                </OverlayTrigger>
              )}
            </div>
          ) : (
            <div className="rightactions">
              <Link to="/">
                <MdOutlineBookmarkAdd />
              </Link>
              <Link to="/">
                <GoPlay />
              </Link>
              <Link to="/">
                <CiSaveUp2 />
              </Link>
              <OverlayTrigger
                trigger="click"
                placement="bottom"
                overlay={
                  <Popover>
                    <Popover.Body>
                      <Link onClick={openLoginOverlay} className="popover-link">
                        Undo Applause
                      </Link>
                    </Popover.Body>
                  </Popover>
                }>
                <Link>
                  <HiDotsHorizontal />
                </Link>
              </OverlayTrigger>
            </div>
          )}
        </div>
        <Modal
          show={showCommentModal}
          onHide={closeCommentModal}
          className="modal fade modal-right">
          <Modal.Header closeButton>
            <Modal.Title>Responses</Modal.Title>
          </Modal.Header>
          <Modal.Body className="modal-dialog-scrollable">
            <Form onSubmit={handleSubmitComment}>
              <Form.Group controlId="commentText">
                <Form.Label>
                  <span>
                    <img
                      src={`https://mediunbackend-1.onrender.com${user?.image}`}
                      alt=""
                    />
                    <h5>
                      {`${user?.first_name} ${user?.last_name}`.toUpperCase()}
                    </h5>
                  </span>
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="What are your thoughts?"
                />
              </Form.Group>
              <div className="formButton">
                <Button type="submit" variant="success">
                  Respond
                </Button>
              </div>
            </Form>
            <div className="comments">
              {comments.length ? (
                comments.map((comment, index) => (
                  <div key={index} className="singleComment">
                    <div className="commentTopRow">
                      <span>
                        <img src="" alt="" className="img-fluid" />
                        <h5>
                          {`${comment.first_name} ${comment.last_name}`.toUpperCase()}{" "}
                          <br />
                          <p>{formatDate(comment.createdAt)}</p>
                          {/* <small>{formatTime(comment.createdAt)}</small> */}
                        </h5>
                      </span>
                      {user &&
                      user.first_name === comment.first_name &&
                      user.last_name === comment.last_name ? (
                        <OverlayTrigger
                          trigger="click"
                          placement="bottom"
                          overlay={
                            <Popover id={`popover-${comment._id}`}>
                              <Popover.Body>
                                <Link>
                                  <BsPencilSquare /> Edit This Comment
                                </Link>
                                <Link
                                  onClick={() => deleteComment(comment._id)}>
                                  Delete This Comment
                                </Link>
                                <Link
                                  onClick={() =>
                                    updateCommentUnclap(comment._id)
                                  }
                                  className="popover-link">
                                  Undo Comment Applause
                                </Link>
                              </Popover.Body>
                            </Popover>
                          }>
                          <Link>
                            <HiDotsHorizontal />
                          </Link>
                        </OverlayTrigger>
                      ) : (
                        <OverlayTrigger
                          trigger="click"
                          placement="bottom"
                          overlay={
                            <Popover>
                              <Popover.Body>
                                <Link
                                  onClick={() =>
                                    updateCommentUnclap(comment._id)
                                  }
                                  className="popover-link">
                                  Undo Comment Applause
                                </Link>
                              </Popover.Body>
                            </Popover>
                          }>
                          <Link>
                            <HiDotsHorizontal />
                          </Link>
                        </OverlayTrigger>
                      )}
                    </div>

                    <div className="commentBody">
                      <h6>{comment.body}</h6>
                    </div>
                    <div className="commentBottomRow">
                      <Link
                        onClick={() => updateCommentClap(comment._id)}
                        className="commentClap">
                        <PiHandsClappingThin />
                        <span>{comment.clap}</span>
                      </Link>
                      <Link>Reply</Link>
                    </div>
                    <hr />
                  </div>
                ))
              ) : (
                <p>
                  There are currently no responses for this story. Be the first
                  to respond.
                </p>
              )}
            </div>
          </Modal.Body>
        </Modal>
        <div className="blogImg">
          <img
            src={`https://mediunbackend-1.onrender.com${post.image}`}
            alt=""
          />
        </div>
        <div className="blogBody">
          <p>{post.body}</p>
        </div>
        <div className="interactions">
          {user ? (
            <div className="leftactions">
              <Link onClick={updateClap}>
                <PiHandsClappingThin />
                <span>{post.clap}</span>
              </Link>
              <Link onClick={openCommentModal}>
                <FaRegComment />
                <span>{totalComment}</span>
              </Link>
            </div>
          ) : (
            <div className="leftactions">
              <Link onClick={openLoginOverlay}>
                <PiHandsClappingThin />
                <span>{post.clap}</span>
              </Link>
              <Link onClick={openLoginOverlay}>
                <FaRegComment />
                <span>{totalComment}</span>
              </Link>
            </div>
          )}
          {user ? (
            <div className="rightactions">
              <Link>
                <MdOutlineBookmarkAdd />
              </Link>
              <Link>
                <GoPlay />
              </Link>
              <Link>
                <CiSaveUp2 />
              </Link>
              {user.first_name === post.first_name &&
              user.last_name === post.last_name ? (
                <OverlayTrigger
                  trigger="click"
                  placement="bottom"
                  overlay={
                    <Popover id={`popover-${post._id}`}>
                      <Popover.Body>
                        <Link
                          to={`/useredit/${post._id}`}
                          className="popover-link">
                          <BsPencilSquare /> Edit Story
                        </Link>
                        <button onClick={deletePost} className="popover-btn">
                          <BsTrash /> Delete Story
                        </button>
                        <Link onClick={updateUnClap} className="popover-link">
                          Undo Applause
                        </Link>
                      </Popover.Body>
                    </Popover>
                  }>
                  <Link>
                    <HiDotsHorizontal />
                  </Link>
                </OverlayTrigger>
              ) : (
                <OverlayTrigger
                  trigger="click"
                  placement="bottom"
                  overlay={
                    <Popover>
                      <Popover.Body>
                        <Link onClick={updateUnClap} className="popover-link">
                          Undo Applause
                        </Link>
                      </Popover.Body>
                    </Popover>
                  }>
                  <Link>
                    <HiDotsHorizontal />
                  </Link>
                </OverlayTrigger>
              )}
            </div>
          ) : (
            <div className="rightactions">
              <Link to="/">
                <MdOutlineBookmarkAdd />
              </Link>
              <Link to="/">
                <GoPlay />
              </Link>
              <Link to="/">
                <CiSaveUp2 />
              </Link>
              <OverlayTrigger
                trigger="click"
                placement="bottom"
                overlay={
                  <Popover>
                    <Popover.Body>
                      <Link onClick={openLoginOverlay} className="popover-link">
                        Undo Applause
                      </Link>
                    </Popover.Body>
                  </Popover>
                }>
                <Link>
                  <HiDotsHorizontal />
                </Link>
              </OverlayTrigger>
            </div>
          )}
        </div>
      </div>
      <div className="footColour">
        <div className="singlePost">
          <div className="aboutAuthor">
            <img
              src={`https://mediunbackend-1.onrender.com${post.author_img}`}
              alt=""
            />
            <div className="aboutAuthorFirst">
              <div className="left">
                <h1>Written by {`${post.first_name} ${post.last_name}`}</h1>
              </div>
              <div className="right">
                <Link>Follow</Link>
                <Link className="authorIcons">
                  <LuMailPlus />
                </Link>
                <Link className="authorIcons">
                  <PiHandHeartLight />
                </Link>
              </div>
            </div>
            <p>xxx Followers</p>
            <h6>
              Commentary on Games, Music, Tech, Movies | Support Me: <br />
              https://ko-fi.com/xxx | <br /> Threads:
              https://www.threads.net/@xxx
            </h6>
          </div>
          <hr />
          <div className="moreFrom">
            <h3>More from {`${post.first_name} ${post.last_name}`}</h3>
            <div className="moreFromPosts">
              {authorPosts.length ? (
                authorPosts.map((authorPosts, index) => (
                  <Link
                    to={`/singlepost/${authorPosts._id}`}
                    key={index}
                    className="moreFromPost">
                    <img
                      src={`https://mediunbackend-1.onrender.com${authorPosts.image}`}
                      alt=""
                      className="postImg"
                    />
                    <div className="postAuthor">
                      <div className="authorImg">
                        <img
                          src={`https://mediunbackend-1.onrender.com${authorPosts.author_img}`}
                          alt=""
                        />
                      </div>
                      <div className="author">
                        <h5>{`${authorPosts.first_name} ${authorPosts.last_name}`}</h5>
                      </div>
                    </div>
                    <p>{authorPosts.title}</p>
                    {user ? (
                      <div>
                        <Link onClick={updateClap}>
                          <PiHandsClappingThin />
                          <span>{authorPosts.clap}</span>
                        </Link>
                        <Link>
                          <FaRegComment />
                          <span>{authorPosts.comment}</span>
                        </Link>
                      </div>
                    ) : (
                      <div>
                        <Link onClick={openLoginOverlay}>
                          <PiHandsClappingThin />
                          <span>{authorPosts.clap}</span>
                        </Link>
                        <Link onClick={openLoginOverlay}>
                          <FaRegComment />
                          <span>{authorPosts.comment}</span>
                        </Link>
                      </div>
                    )}
                  </Link>
                ))
              ) : (
                <p>No Other Posts for Author</p>
              )}
            </div>
          </div>
          <div className="recommended">
            <h1>Recommended</h1>
          </div>
        </div>
        <Footer />
      </div>
      {showLoginOverlay && (
        <Overlay
          handleClose={closeLoginOverlay}
          isLoginOverlay={true}
          openEmailSignIn={openEmailSignIn}
          openRegisterOverlay={openRegisterOverlay}
        />
      )}
      {showRegisterOverlay && (
        <Overlay
          handleClose={closeRegisterOverlay}
          isRegisterOverlay={true}
          openEmailSignUp={openEmailSignUp}
          openLoginOverlay={openLoginOverlay}
        />
      )}
      {showEmailSignIn && (
        <Overlay handleClose={closeEmailSignIn} isEmailSignInOverlay={true} />
      )}
      {showEmailSignUp && (
        <Overlay handleClose={closeEmailSignUp} isEmailSignUpOverlay={true} />
      )}
    </div>
  );
}
export default SinglePost;
