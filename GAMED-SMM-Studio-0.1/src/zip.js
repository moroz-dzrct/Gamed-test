class Archive{
 constructor(){this.files=[]}
 file(name,blob){this.files.push([name,blob])}
 async generateAsync(){
  const table=Uint32Array.from({length:256},(_,i)=>{for(let j=0;j<8;j++)i=i&1?(i>>>1)^0xedb88320:i>>>1;return i})
  const data=[],directory=[]
  let offset=0,len=0
  for(const [name,blob] of this.files){
   const f=new TextEncoder().encode(name),bytes=new Uint8Array(await blob.arrayBuffer())
   let crc=-1
   for(let i=0;i<bytes.length;i++)crc=(crc>>>8)^table[(crc^bytes[i])&255]
   const local=new Uint8Array(30),v=new DataView(local.buffer)
   v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(12,33,true)
   v.setUint32(14,~crc,true);v.setUint32(18,bytes.length,true);v.setUint32(22,bytes.length,true);v.setUint16(26,f.length,true)
   const central=new Uint8Array(46),d=new DataView(central.buffer)
   d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);central.set(local.subarray(4),6);d.setUint32(42,offset,true)
   data.push(local,f,blob);directory.push(central,f)
   offset+=30+f.length+bytes.length;len+=46+f.length
  }
  const end=new DataView(new ArrayBuffer(22))
  end.setUint32(0,0x06054b50,true);end.setUint16(8,this.files.length,true);end.setUint16(10,this.files.length,true)
  end.setUint32(12,len,true);end.setUint32(16,offset,true)
  return new Blob([...data,...directory,end],{type:'application/zip'})
 }
}
