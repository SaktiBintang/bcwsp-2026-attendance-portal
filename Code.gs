function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('OFFICIAL ATTENDANCE PORTAL BCWSP 2026')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function submitForm(form) {
  const name = form.name;
  const institution = form.institution;
  const country = form.country;
  const email = form.email;
  const phone = form.phone;
  const status = form.status;
  const attendanceMode = form.attendanceMode;
  const conferenceDay = form.conferenceDay;
  const signature = form.signature;
  
  const timestamp = new Date();

  const signatureData = signature.replace(/^data:image\/(png|jpg);base64,/, "");
  const signatureBlob = Utilities.newBlob(
    Utilities.base64Decode(signatureData),
    "image/png",
    "signature_" + name.replace(/\s+/g, '_') + "_" + new Date().getTime() + ".png"
  );

  const folder = DriveApp.getFolderById("YOUR_GOOGLE_DRIVE_FOLDER_ID");
  const file = folder.createFile(signatureBlob);
  
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Form');
  sheet.appendRow([
    timestamp,           
    name,               
    institution,         
    country,             
    email,               
    phone,               
    status,              
    attendanceMode,      
    conferenceDay,       
    file.getUrl()        
  ]);

  return { status: "success" };
}