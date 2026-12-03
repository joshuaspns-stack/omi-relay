var ULTRON_EMAIL = "ultronmail@muse.ai";

function doPost(e) {
  try {
    var body = (e && e.postData && e.postData.contents) ? e.postData.contents : "";
    var convId = "";
    var title = "";
    try {
      var data = JSON.parse(body);
      convId = data.id || (data.conversation && data.conversation.id) || "";
      title = (data.structured && data.structured.title) || data.title || "";
    } catch (err) {}
    var subject = "Omi: new conversation completed" + (title ? " - " + title : "");
    var lines = [
      "A new Omi conversation just completed.",
      "",
      "Conversation ID: " + (convId || "(not in payload)"),
      "Title: " + (title || "(none)"),
      "",
      "Ultron: pull this conversation through the Omi connector, check whether Josh left a command in it, acknowledge any command in chat, and start the work under the standing gates. The hourly Omi check remains the backstop."
    ];
    GmailApp.sendEmail(ULTRON_EMAIL, subject, lines.join("\n"));
    return ContentService.createTextOutput("ok");
  } catch (err2) {
    return ContentService.createTextOutput("error");
  }
}
