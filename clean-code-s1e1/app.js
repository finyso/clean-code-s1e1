//document is the dom can be accessed in the console with document.window.
// tree is from the top, html, body, p etc.

//problem: user interaction does not provide the correct results.
//solution: add interactivity so the user can manage daily tasks.
//break things down into smaller steps and take each step at a time.


// event handling, user interaction is what starts the code execution.

var taskinput=document.getelementbyid("new-task");//add a new task.
var addbutton=document.getelementsbytagname("button")[0];//first button
var incompletetaskholder=document.getelementbyid("incompletetasks");//ul of #incompletetasks
var completedtasksholder=document.getelementbyid("completed-tasks");//completed-tasks


//new task list item
var createnewtaskelement=function(taskstring){

  var listitem=document.createelement("li");

  //input (checkbox)
  var checkbox=document.createelement("input");//checkbx
  //label
  var label=document.createelement("label");//label
  //input (text)
  var editinput=document.createelement("input");//text
  //button.edit
  var editbutton=document.createelement("button");//edit button

  //button.delete
  var deletebutton=document.createelement("button");//delete button
  var deletebuttonimg=document.createelement("img");//delete button image

  label.innertext=taskstring;
  label.classname='task';

  //each elements, needs appending
  checkbox.type="checkbox";
  editinput.type="text";
  editinput.classname="task";

  editbutton.innertext="edit"; //innertext encodes special characters, html does not.
  editbutton.classname="edit";

  deletebutton.classname="delete";
  deletebuttonimg.src='./remove.svg';
  deletebutton.appendchild(deletebuttonimg);


  //and appending.
  listitem.appendchild(checkbox);
  listitem.appendchild(label);
  listitem.appendchild(editinput);
  listitem.appendchild(editbutton);
  listitem.appendchild(deletebutton);
  return listitem;
}



var addtask=function(){
  console.log("add task...");
  //create a new list item with the text from the #new-task:
  if (!taskinput.value) return;
  var listitem=createnewtaskelement(taskinput.value);

  //append listitem to incompletetaskholder
  incompletetaskholder.appendchild(listitem);
  bindtaskevents(listitem, taskcompleted);

  taskinput.value="";

}

//edit an existing task.

var edittask=function(){
  console.log("edit task...");
  console.log("change 'edit' to 'save'");


  var listitem=this.parentnode;

  var editinput=listitem.queryselector('input[type=text]');
  var label=listitem.queryselector("label");
  var editbtn=listitem.queryselector(".edit");
  var containsclass=listitem.classlist.contains("editmode");
  //if class of the parent is .editmode
  if(containsclass){

    //switch to .editmode
    //label becomes the inputs value.
    label.innertext=editinput.value;
    editbtn.innertext="edit";
  }else{
    editinput.value=label.innertext;
    editbtn.innertext="save";
  }

  //toggle .editmode on the parent.
  listitem.classlist.toggle("editmode");
};


//delete task.
var deletetask=function(){
  console.log("delete task...");

  var listitem=this.parentnode;
  var ul=listitem.parentnode;
  //remove the parent list item from the ul.
  ul.removechild(listitem);

}


//mark task completed
var taskcompleted=function(){
  console.log("complete task...");

  //append the task list item to the #completed-tasks
  var listitem=this.parentnode;
  completedtasksholder.appendchild(listitem);
  bindtaskevents(listitem, taskincomplete);

}


var taskincomplete=function(){
  console.log("incomplete task...");
//mark task as incomplete.
  //when the checkbox is unchecked
  //append the task list item to the #incompletetasks.
  var listitem=this.parentnode;
  incompletetaskholder.appendchild(listitem);
  bindtaskevents(listitem,taskcompleted);
}



var ajaxrequest=function(){
  console.log("ajax request");
}

//the glue to hold it all together.


//set the click handler to the addtask function.
addbutton.onclick=addtask;
addbutton.addeventlistener("click",addtask);
addbutton.addeventlistener("click",ajaxrequest);


var bindtaskevents=function(tasklistitem,checkboxeventhandler){
  console.log("bind list item events");
//select listitems children
  var checkbox=tasklistitem.queryselector("input[type=checkbox]");
  var editbutton=tasklistitem.queryselector("button.edit");
  var deletebutton=tasklistitem.queryselector("button.delete");


  //bind edittask to edit button.
  editbutton.onclick=edittask;
  //bind deletetask to delete button.
  deletebutton.onclick=deletetask;
  //bind taskcompleted to checkboxeventhandler.
  checkbox.onchange=checkboxeventhandler;
}

//cycle over incompletetaskholder ul list items
//for each list item
for (var i=0; i<incompletetaskholder.children.length;i++){

  //bind events to list items chldren(taskscompleted)
  bindtaskevents(incompletetaskholder.children[i],taskcompleted);
}




//cycle over completedtasksholder ul list items
for (var i=0; i<completedtasksholder.children.length;i++){
  //bind events to list items chldren(tasksincompleted)
  bindtaskevents(completedtasksholder.children[i],taskincomplete);
}




// issues with usability don't get seen until they are in front of a human tester.

//prevent creation of empty tasks.

//change edit to save when you are in edit mode.