window.loadChunkedAsset=async function(base,count,type){
  const parts=await Promise.all(Array.from({length:count},async(_,i)=>{
    const response=await fetch(base+'.part'+i);
    if(!response.ok)throw new Error('Asset chunk failed: '+response.status+' '+i);
    return response.arrayBuffer();
  }));
  return new Blob(parts,{type});
};
