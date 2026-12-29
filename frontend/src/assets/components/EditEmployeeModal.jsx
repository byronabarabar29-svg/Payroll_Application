import React from "react";

const EditModal = ({ isOpen, OnClose }) => {
  if (!isOpen) return null;

  return (
    <>
      <dialog className="modal modal-open">
        <div className="modal-box">
          <h1>Hello There</h1>
          <button className="btn btn-outline" onClick={OnClose}>Close</button>
        </div>
      </dialog>
    </>
  );
};

export default EditModal;
