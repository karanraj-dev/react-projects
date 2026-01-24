import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";



function App(){
  let[list,setList] = useState([
    {id: 1, course: "html", checked: true},
    {id: 2, course: "css", checked: true},
    {id: 3, course: "js", checked: true},
    {id: 4, course: "react", checked: false}
  ]);
  let[input,setInput] = useState("");
  let[isediting,setIsediting] = useState(false);
  let[editid,setEditid] = useState(null);

  function addListitems(){
    if(isediting){
      let editedList = list.map((ele,index)=>{
        return editid === index ? {...ele,course : input} : ele;
      });
      setList(editedList);
      setIsediting(false);
      setEditid(null);
      setInput("");
    }else{
      input!== "" && setList((prevlist) => [...prevlist,{id: list.length, course: input, checked:false}]);
      setInput("");
    }
  }
  function inputText(e){
    setInput(e.target.value)
  }
  function deleteList(deleteindex){
   let newList = list.filter((ele,index) =>{
    return index !== deleteindex;
   })
   setList(newList);
  }
  const editList = (editindex) =>{
    setInput(list[editindex].course);
    setIsediting(true);
    setEditid(editindex);
  }
  function updateCheck(checkindex){
    console.log(checkindex);
    let updatedList = list.map((ele,index) => {
      return checkindex == index ? {...ele, checked : !ele.checked} : ele;
    });

    console.log(updatedList);
    setList(updatedList);
    
  }

  return (
    <div>
      <input type="text" onChange={inputText} value={input}/>
      <button onClick={addListitems}>Add</button>
      {
        list.map((ele,index) => {
          return (
            <div key={index}>
              <input type="checkbox" checked={ele.checked} onChange={()=>updateCheck(index)}></input>
              <span>{ele.course}</span>
              <FaEdit role="button" tabIndex={0} onClick={()=>{editList(index)}}/>
              <MdDelete role="button" tabIndex={0} onClick={() => {deleteList(index)}}/>
            </div>
          )
        })
      }
    </div>
  )
}

export default App