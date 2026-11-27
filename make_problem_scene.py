from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math, subprocess

W,H,FPS,DUR=1440,810,30,5
OUT=Path('/home/ubuntu/relayai/video_assets/problem_frames'); OUT.mkdir(exist_ok=True)
font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

def rr(d, xy, r, fill, outline=None, width=1): d.rounded_rectangle(xy, radius=r, fill=fill, outline=outline, width=width)
def frame(i):
 t=i/FPS
 im=Image.new('RGB',(W,H),(244,242,232)); d=ImageDraw.Draw(im)
 # room and table
 d.rectangle((0,0,W,545), fill=(235,239,232)); d.rectangle((0,545,W,H), fill=(207,181,144))
 d.line((0,545,W,545), fill=(174,145,111), width=4)
 # window light
 rr(d,(88,92,420,370),14,(217,235,229),(156,188,178),4); d.line((254,92,254,370), fill=(156,188,178),width=4); d.line((88,230,420,230), fill=(156,188,178),width=4)
 # lamp / plant accents
 d.ellipse((1160,110,1210,160), fill=(248,210,102)); d.rectangle((1182,160,1190,282), fill=(98,74,60))
 d.ellipse((1260,360,1360,455), fill=(104,155,122)); d.rectangle((1306,445,1320,545), fill=(98,74,60))
 # person body and head
 cx=650; head_y=285
 d.ellipse((cx-72,head_y-72,cx+72,head_y+72), fill=(197,139,102), outline=(99,66,55), width=3)
 
 if t < 2.0:
  d.arc((cx-43,head_y-8,cx+43,head_y+45),0,180, fill=(70,44,38), width=4)
 else:
  d.line((cx-34,head_y+32,cx+34,head_y+32), fill=(70,44,38), width=4)
  d.line((cx-45,head_y-20,cx-12,head_y-28), fill=(70,44,38), width=4)
  d.line((cx+12,head_y-28,cx+45,head_y-20), fill=(70,44,38), width=4)
 d.ellipse((cx-35,head_y-10,cx-25,head_y), fill=(35,35,35)); d.ellipse((cx+25,head_y-10,cx+35,head_y), fill=(35,35,35))
 d.arc((cx-78,head_y-85,cx+78,head_y+12),180,350, fill=(50,47,46), width=22)
 d.rounded_rectangle((cx-135,430,cx+135,790), radius=80, fill=(45,111,111))
 # arms on table
 d.line((cx-70,535,530,650), fill=(197,139,102), width=34); d.line((cx+70,535,795,620), fill=(197,139,102), width=34)
 # letter, wobbling at first then placed down
 angle = 2.5*math.sin(t*5) if t < 3.2 else 0
 paper=Image.new('RGBA',(410,270),(0,0,0,0)); pd=ImageDraw.Draw(paper)
 pd.rounded_rectangle((0,0,409,269), radius=9, fill=(255,254,248), outline=(151,147,134), width=3)
 pd.text((28,22),'UTILITY NOTICE',font=ImageFont.truetype(bold,24),fill=(32,55,54))
 pd.line((28,70,370,70), fill=(217,182,78), width=5)
 for j in range(7): pd.line((28,100+j*22,365-(j%3)*35,100+j*22), fill=(162,164,158), width=4)
 pd.text((28,238),'28 NOV     1 DEC     €64.80',font=ImageFont.truetype(font,17),fill=(70,74,71))
 paper=paper.rotate(angle, resample=Image.Resampling.BICUBIC, expand=True)
 px=700 if t<3.2 else 620; py=420 if t<3.2 else 470
 im.paste(paper,(px,py),paper)
 # phone / calendar becomes prominent
 rr(d,(930,480,1120,690),18,(29,45,49),(11,28,29),5)
 d.rectangle((950,520,1100,650), fill=(226,239,226)); d.text((970,535),'NOV',font=ImageFont.truetype(bold,26),fill=(32,103,95))
 d.text((970,580),'28',font=ImageFont.truetype(bold,58),fill=(31,45,45)); d.line((970,650,1080,650),fill=(217,182,78),width=5)
 # worried gesture in middle
 if 2.3 < t < 4.1:
  d.line((cx-45,head_y+75,cx-5,head_y+145), fill=(197,139,102), width=25)
 # overlays
 d.text((70,56),'THE PROBLEM',font=ImageFont.truetype(bold,22),fill=(20,112,105))
 d.line((70,92,260,92),fill=(20,160,147),width=3)
 rr(d,(70,625,900,750),18,(8, 30, 31),)
 d.text((105,655),'Too much fine print. Real decisions.',font=ImageFont.truetype(bold,39),fill=(247,248,240))
 d.text((105,708),'When every date and obligation matters, guessing is not a plan.',font=ImageFont.truetype(font,24),fill=(207,229,221))
 return im

for i in range(FPS*DUR): frame(i).save(OUT/f'frame-{i:04d}.png')
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i',str(OUT/'frame-%04d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-r',str(FPS),'/home/ubuntu/relayai/video_assets/problem-opening-motion.mp4'],check=True)
print('created problem-opening-motion.mp4')
