function findToolbar(){
    const selectors=[
        '.btC',
        '.aDh',
        '[role="toolbar"]',
        '.gU.Up'
    ];
    for(const selector of selectors){
        const toolbar=document.querySelector(selector);
        if(toolbar) return toolbar
        
    }
    return null
}
function createAIButton(){
    const button=document.createElement('div');
    button.className='T-I J-J5-Ji aoO v7 T-I-atl L3';
    button.style.marginRight='8px';
    button.innerHTML='AI Reply';
    button.setAttribute('role','button');
    button.setAttribute('data-tooltip','Generate AI reply');
    return button; 
}
function getEmailContent(){
    const selectors=[
        '.h7',
        '.a3s.aiL',
        '.gmail_quote',
        '[role="presentation"]'
    ];
    for(const selector of selectors){
        const content=document.querySelector(selector);
        if(content) return content.innerText.trim();
    }
    return ""
}
function injectButton(){
    const existingButton=document.querySelector('.ai-reply-button');
    if(existingButton) existingButton.remove();
    const toolbar=findToolbar();
    if(!toolbar){
        alert("unable to use E-mail AI extension as toolbar not detected")
        return ;
    }
    const btn=createAIButton();
    btn.classList.add('ai-reply-button')
    btn.addEventListener('click',async()=>{
        try{
            btn.innerHTML="Generating ...."
            btn.disabled=true;
            const emailContent=getEmailContent();
            const response=await fetch('https://emailai-zuce.onrender.com/api/email/generate',{
                method:'POST',
                headers:{
                    'Content-type':'application/json',
                },
                body:JSON.stringify({
                    "emailContent": "hey hi how are you",
                    "tone": "professional"
                })
            });
            if(!response.ok){
                throw new Error("api request failed");
            }
            const generatedReply=await response.text();
            const composeBox=document.querySelector('[role="textbox"][g_editable="true"]')
            if(composeBox){
                composeBox.focus();
                document.execCommand('insertText',false,generatedReply);
            }else{
                throw new Error ("compose box was not found")
            }
        }catch(error){
            alert(`error detected ${error}`);
        }finally{
            btn.innerHTML="AI Reply";
            btn.disabled=false;
        }
    })
    toolbar.insertBefore(btn,toolbar.firstChild)

}
const observer=new MutationObserver((mutations)=>{
    for(const mutation of mutations){
        const addedNodes=Array.from(mutation.addedNodes);
        const hasComposeElements=addedNodes.some(node=>
            node.nodeType===Node.ELEMENT_NODE && (node.matches('.aDh, .btc, [role="dialog"]')||node.querySelector('.aDh, .btc, [role="dialog"]'))
        );
        if(hasComposeElements){
            setTimeout(injectButton,500);
        }
    }
})
observer.observe(document.body,{
    childList:true,
    subtree:true
})