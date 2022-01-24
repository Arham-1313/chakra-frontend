import React, { createContext, useContext, useState } from 'react'
import EditModal from '../components/Filemanager/EditModal'

const EditModalContext = createContext({
  showEditModal: false,
  setShowEditModal: () => {}
})

const EditModalEditProvider = ({ children }) => {
  const [showEditModal, setShowEditModal] = useState(false)

  return (
    <>
      <EditModal
        showModal={showEditModal}
        close={() => {
          setShowEditModal(false)
        }}
      />
      <EditModalContext.Provider value={{ showEditModal, setShowEditModal }}>
        {children}
      </EditModalContext.Provider>
    </>
  )
}

export const useEditModal = () => {
  const { showEditModal, setShowEditModal } = useContext(EditModalContext)
  return { showEditModal, setShowEditModal }
}

export default EditModalEditProvider
