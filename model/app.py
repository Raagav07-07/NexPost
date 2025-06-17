from flask import Flask,request
from flask_cors import CORS
from transformers import BlipProcessor, BlipForConditionalGeneration
from PIL import Image
app=Flask(__name__)
CORS(app)
@app.route('/gencap',methods=['POST'])
def Generate():
    mage=request.files['image']
    processor=BlipProcessor.from_pretrained('Salesforce/blip-image-captioning-large')
    model=BlipForConditionalGeneration.from_pretrained('Salesforce/blip-image-captioning-large')
    image=Image.open(mage).convert('RGB')
    input=processor(image,"",return_tensors="pt")
    output=model.generate(**input)
    #print(f"Description:{processor.decode(output[0],skip_special_tokens=True)}")
    from google import genai
    from google.genai import types
    client = genai.Client(api_key="AIzaSyAoZQpPkGqd_vwRmn0mfepPoytiXeDSFAs")
    response = client.models.generate_content(
        model="gemini-2.0-flash",
        config=types.GenerateContentConfig(
            system_instruction="You are a Twitter caption Generator"),
            contents=f"Generate a unique caption for twitter post based on the description with appropriate hashtags (only one caption) , description:{processor.decode(output[0],skip_special_tokens=True)}"
            )
    return response.text
if(__name__)=="__main__":
    app.run(debug=True)
