

function mySetLocal(dataName: string, localobjectData: unknown) {
  localStorage.setItem(dataName, JSON.stringify(localobjectData))
}

function mygGetLocal(dataname: string) {
  const stored = localStorage.getItem(dataname)
  return stored ? JSON.parse(stored) : null
}

function updateoneRec(recindex: number, newrec: Rec) {
return  
  /*
  // if recindex is -1, it means it's a new record, so we push it to the array. Otherwise, we update the existing record at the specified index.
  if (recindex === -1) {
    todo.todorectable.push(newrec)
  } 
  else {
    todo.todorectable[recindex] = newrec
    mySetLocal("todo", todo)
  }
  lastfocused = recindex
  */
}

export {  updateoneRec  }
  