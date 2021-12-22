export const getComponentJson = (jsonData, componentId) => {
  var children = jsonData.children //jsonData has first component HTML
  return searchComponent(
    jsonData.children,
    componentId,
    0,
    jsonData.children.length - 1
  )
}

// This is a binary search for the given ID inside the json we have.
// Since IDs are assigned in an increasing order, a binary search works
// effectively here.

export const searchComponent = (
  childrenArray,
  componentId,
  startIdx,
  endIdx
) => {
  if (startIdx === endIdx) {
    if (childrenArray[startIdx].id === componentId)
      return childrenArray[startIdx]
    if (childrenArray[startIdx].children === undefined) return null
    else {
      if (typeof childrenArray[startIdx].children === undefined) return null
      return searchComponent(
        childrenArray[startIdx].children,
        componentId,
        0,
        childrenArray[startIdx].children.length - 1
      )
    }
  }

  if (childrenArray[parseInt(endIdx / 2)].id === componentId) {
    return childrenArray[parseInt(endIdx / 2)]
  } else if (childrenArray[parseInt(endIdx / 2)].id > componentId) {
    return searchComponent(
      childrenArray.slice(startIdx, parseInt(endIdx / 2) + 1),
      componentId,
      0,
      parseInt(endIdx / 2) - startIdx
    )
  } else if (childrenArray[parseInt(endIdx / 2)].id < componentId) {
    if (childrenArray[parseInt(endIdx / 2) + 1].id > componentId) {
      return searchComponent(
        childrenArray[parseInt(endIdx / 2)].children,
        componentId,
        0,
        childrenArray[parseInt(endIdx / 2)].children.length - 1
      )
    }

    var slice =
      parseInt(endIdx / 2) + 1 === endIdx
        ? Array(childrenArray[endIdx])
        : childrenArray.slice(parseInt(endIdx / 2) + 1, endIdx + 1)

    return searchComponent(
      slice,
      componentId,
      0,
      endIdx - (parseInt(endIdx / 2) + 1)
    )
  }
}
