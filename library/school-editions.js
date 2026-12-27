(() => {
  "use strict";
  const books=[
    ["p1a","一年级上册","primary","c3e06fe4-c6b3-49cb-8727-4f8ff69bbfbc"],
    ["p1b","一年级下册","primary","6bf8ae7e-d987-40b4-8fb3-bbb98fcb50b5"],
    ["p2a","二年级上册","primary","8cfc5a2a-425c-4b9a-a97c-e78d4a4c1e3a"],
    ["p2b","二年级下册","primary","c1897b18-b302-4e8d-9fd4-40915c4b05c2"],
    ["p3a","三年级上册","primary","33c8d495-9862-4e19-aab9-61d2af08608a"],
    ["p3b","三年级下册","primary","8666a8bd-a0e7-49aa-ba07-bf419ceead24"],
    ["p4a","四年级上册","primary","654e3d1e-c995-4340-81c5-abd7881d835b"],
    ["p4b","四年级下册","primary","aa00ab9d-b343-4542-b16d-9c3900b3444b"],
    ["p5a","五年级上册","primary","d0d6252f-2233-4f66-9ac9-440638d56fec"],
    ["p5b","五年级下册","primary","83339b94-2b33-4a9b-ba0e-026b4fdd4f0e"],
    ["p6a","六年级上册","primary","845136d4-e27b-4e7e-b9a9-00cadf4f9e20"],
    ["p6b","六年级下册","primary","8e650f4c-e616-4699-ac0a-4911b22e2f2e"],
    ["px","小学思维拓展","primary",null],
    ["j7a","七年级上册","junior","540ac93d-67fc-4353-9e49-1ef20d02b5a4"],
    ["j7b","七年级下册","junior","81d65033-4cb1-4cf0-ae27-8c367c537c30"],
    ["j8a","八年级上册","junior","81264e9e-22bc-4289-8389-13b40433b5ba"],
    ["j8b","八年级下册","junior","e91a6f80-2a9a-4452-a47e-b9ec164156ff"],
    ["j9a","九年级上册","junior","937a48c1-de81-4cc6-91b2-617cd859de4b"],
    ["j9b","九年级下册","junior","ab188631-292c-455e-8082-e09a0ab4001c"],
    ["jx","中考核心思维模型与衔接","junior",null],
    ["h1","必修第一册","senior","6e764703-6e5e-4ea3-9462-34652c2678ef"],
    ["h2","必修第二册","senior","d296fc79-8d47-4b18-862c-6df49adc2ce0"],
    ["hx1","选择性必修第一册","senior","d0fd2c1f-6b4f-43f0-8229-de0a53b197df"],
    ["hx2","选择性必修第二册","senior","99c1fb5b-d1e0-4238-90b9-a573ab84bf08"],
    ["hx3","选择性必修第三册","senior","ffaba6c3-497d-47b0-b91a-784f43625507"],
    ["hx4","高考压轴方法与大学衔接","senior",null]
  ];
  for(const [id,name,level,contentId] of books){
    const textbook=contentId?{url:"https://basic.smartedu.cn/tchMaterial/detail?"+new URLSearchParams({
      contentType:"assets_document",contentId,catalogType:"tchMaterial",subCatalog:"tchMaterial"
    })}:{original:true};
    const modelScript=level==="primary"?"library/models-textbook-primary.js":"library/models-textbook-school.js";
    AtlasBooks.registerEdition(id,{name,level,direction:"algebra",textbook,modelScript});
  }
})();
