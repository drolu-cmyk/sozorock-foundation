// Offline 24 fps motion proof. Each surface is in scene space. The bridge uses a
// perspective lens, the stationery and the county relief use a telecentric lens.
#include <sstream>
#include <array>
#include <stdexcept>

#include <cmath>
#include <algorithm>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
using ptr=void*;
struct Ext{double xb,yb,w,h,xa,ya;};
struct Mat{double xx,yx,xy,yy,x0,y0;};
extern "C"{
ptr cairo_image_surface_create(int,int,int);ptr cairo_image_surface_create_for_data(unsigned char*,int,int,int,int);
ptr cairo_create(ptr);void cairo_destroy(ptr);void cairo_set_source_rgb(ptr,double,double,double);void cairo_set_source_rgba(ptr,double,double,double,double);
void cairo_set_source_surface(ptr,ptr,double,double);void cairo_paint(ptr);void cairo_save(ptr);void cairo_restore(ptr);void cairo_fill(ptr);
void cairo_transform(ptr,Mat*);void cairo_translate(ptr,double,double);void cairo_rotate(ptr,double);void cairo_scale(ptr,double,double);
void cairo_rectangle(ptr,double,double,double,double);void cairo_move_to(ptr,double,double);void cairo_line_to(ptr,double,double);void cairo_arc(ptr,double,double,double,double,double);
void cairo_new_sub_path(ptr);void cairo_stroke(ptr);void cairo_set_line_width(ptr,double);void cairo_surface_destroy(ptr);int cairo_surface_write_to_png(ptr,const char*);
void cairo_text_extents(ptr,const char*,Ext*);void cairo_set_font_face(ptr,ptr);void cairo_set_font_size(ptr,double);void cairo_show_text(ptr,const char*);
int FT_Init_FreeType(ptr*);int FT_New_Face(ptr,const char*,long,ptr*);ptr cairo_ft_font_face_create_for_ft_face(ptr,int);
unsigned char *WebPDecodeBGRA(const unsigned char*,size_t,int*,int*);void WebPFree(void*);
}
ptr c,s,fonts[4],lib;
using col=int;
constexpr double pi=M_PI;
col N=0x071D3B,R=0x0B2F6E,B=0x0644AD,W=0xffffff,I=0xeff5ff,L=0xA9C6F0,M=0x6e9bdf,P=0xdceaff,K=0x0c1b2c;
void color(col a,double opacity=1){cairo_set_source_rgba(c,(a>>16)/255.,((a>>8)&255)/255.,(a&255)/255.,opacity);}
void save(){cairo_save(c);}void pop(){cairo_restore(c);}void mv(double x,double y){cairo_translate(c,x,y);}void sc(double x,double y){cairo_scale(c,x,y);}
void rot(double deg){cairo_rotate(c,deg*pi/180);}
void rect(double x,double y,double w,double h,col a,double r=0,double opa=1){
 color(a,opa);if(!r)cairo_rectangle(c,x,y,w,h);
 else {cairo_new_sub_path(c);cairo_arc(c,x+w-r,y+r,r,-pi/2,0);cairo_arc(c,x+w-r,y+h-r,r,0,pi/2);cairo_arc(c,x+r,y+h-r,r,pi/2,pi);cairo_arc(c,x+r,y+r,r,pi,1.5*pi);}
 cairo_fill(c);
}
void circ(double x,double y,double rad,col a){color(a);cairo_arc(c,x,y,rad,0,2*pi);cairo_fill(c);}
void tx(double x,double y,string v,int f,double h,col a,double width=999,bool center=false){
 cairo_set_font_face(c,fonts[f]);cairo_set_font_size(c,h);Ext e;cairo_text_extents(c,v.c_str(),&e);
 if(e.xa>width){h*=width/e.xa;cairo_set_font_size(c,h);cairo_text_extents(c,v.c_str(),&e);}
 color(a);cairo_move_to(c,x-(center?e.xa/2:0),y);cairo_show_text(c,v.c_str());
}
void layer(double x,double y,double span,double deg,double pitch,double slant=0){
 save();mv(x,y);sc(span,span);rot(deg);Mat m{1,0,slant,cos(pitch*pi/180),0,0};cairo_transform(c,&m);
}
void shade(double x,double y,double w,double h,double r=5){rect(x+7,y+14,w,h,N,r,.19);rect(x+3,y+6,w,h,N,r,.18);}
void mark(double x,double y,double size,col ink){tx(x,y,"The",1,size*.56,ink);tx(x,y+size*.95,"SozoRock.",1,size,ink);tx(x,y+size*1.53,"Foundation",1,size*.56,ink);}
void pencil(double x,double y,double angle,double scale){
 layer(x,y,scale,angle,0);shade(1,-6,192,15);rect(0,-8,190,16,B);rect(0,-7,190,5,M);rect(0,4,190,4,R);
 rect(169,-8,15,16,I);rect(169,1,15,7,L);for(int i=0;i<4;i++)rect(172+i*3,-8,1,16,M);
 rect(184,-8,16,16,P,2);color(P);cairo_move_to(c,0,-8);cairo_line_to(c,-22,0);cairo_line_to(c,0,8);cairo_fill(c);color(K);
 cairo_move_to(c,-16,-2);cairo_line_to(c,-23,0);cairo_line_to(c,-16,2);cairo_fill(c);pop();
}
void binding(int x,int y,int n,double delta=23){
 for(int i=0;i<n;i++){
 int h=y+i*delta;circ(x+10,h,5,N);circ(x-10,h,5,R);rect(x-13,h-3,26,6,N,3);rect(x-13,h-5,26,6,M,3);rect(x-10,h-5,20,3,P,1.5);rect(x-2,h-5,6,3,W,1.4);
 }}
extern "C" {
 void cairo_surface_flush(ptr); void cairo_surface_mark_dirty(ptr);void cairo_clip(ptr);
 void cairo_close_path(ptr); void cairo_set_antialias(ptr,int);void cairo_set_line_join(ptr,int);
 ptr cairo_font_options_create();void cairo_font_options_set_hint_style(ptr,int);
 void cairo_font_options_set_hint_metrics(ptr,int);void cairo_set_font_options(ptr,ptr);void cairo_font_options_destroy(ptr);
}
using Line=vector<array<double,2>>;
using Path=vector<Line>;
struct V{
 double x=0,y=0,z=0;
 V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
 V operator*(double n)const{return{x*n,y*n,z*n};}
 double dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 V unit()const{return *this*(1/sqrt(dot(*this)));}
 V cross(V b)const{return{y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
};
double rad(double d){return d*pi/180.;}
double ease(double u,double a=0,double b=1){double t=clamp((u-a)/(b-a),0.,1.);return t*t*(3-2*t);}
struct Shot{int first,last;string scene,title,source;};
struct Timing{double u,shift;int cue;};
int width=960,height=540;bool portrait=false;
string format;
bool withTitles=true, withCaptions=true;
double density=1;
int logicalHeight=540;
vector<unsigned char> pixels;
vector<Shot> shots;vector<string> captions;vector<Timing> timings;
double u,elapsed;
double cx=710,cy=230;
struct Camera{
 double pitch=30,theta=-10,zoom=1,pan=0,track=0;
 V project(V p)const{
  double a=rad(theta),b=rad(pitch),right=p.x*cos(a)-p.y*sin(a),down=p.x*sin(a)+p.y*cos(a);
  return {zoom*right,zoom*(down*cos(b)-p.z*sin(b)),zoom*(down*sin(b)+p.z*cos(b))};
 }
 // Page coordinates start at the center of each object. Lift rotates the sheet around its local x axis.
 void plane(double x,double y,double z,double angle=0,double scale=1,double lift=0)const{
  double a=rad(angle),b=rad(lift);
  V o=project({x,y,z}),h=project({cos(a)*scale,sin(a)*scale,0}),v=project({-sin(a)*cos(b)*scale,cos(a)*cos(b)*scale,-sin(b)*scale});
  Mat m{h.x,h.y,v.x,v.y,cx+pan+o.x,cy+track+o.y};
  save();cairo_transform(c,&m);
 }
}cam;
void paintPath(const Path& paths,col ink,double line=0,double opacity=1){
 color(ink,opacity);
 for(auto &path:paths){
  cairo_move_to(c,path[0][0],path[0][1]);
  for(size_t i=1;i<path.size();i++)cairo_line_to(c,path[i][0],path[i][1]);
  if(!line)cairo_close_path(c);
 }
 if(line){cairo_set_line_width(c,line);cairo_stroke(c);}else cairo_fill(c);
}
Path outline,county,state;
void readMap(){
 ifstream in("prep/map.txt");int count=0;
 if(!(in>>count))throw runtime_error("Run make prepare first");
 double val;
 for(int i=0;i<count*6;i++)in>>val;
 for(auto p:{&outline,&county,&state}){
  in>>count;p->resize(count);
  for(auto& line:*p){int n;in>>n;line.resize(n);for(auto&xy:line){in>>xy[0]>>xy[1];xy[1]*=-1;}}
 }
 if(!in)throw runtime_error("Relief missing");
}
void country(int frame){
 double phase=frame*2*pi/240.,w=sin(phase),q=cos(phase);
 cx=portrait?278:725;cy=portrait?672:278;
 cam={34+8*q,-11+10*w,(portrait?66.:60.5)*(1.015-.055*q),5*w,8*q};
 for(int i=24;i>=0;i--){
  cam.plane(0,0,-.018*i);paintPath(outline,i>18?R:i>16?M:i>10?B:i>8?P:i>2?M:i>0?L:I);
  pop();
 }
 cam.plane(0,0,0);
 paintPath(county,B,.007,.7);paintPath(state,B,.015);paintPath(outline,P,.012);pop();
}
struct Face{int group,material;array<V,4> points;};
vector<Face> bridge;
void readRoad(){
 ifstream f("prep/crossing.txt"); Face a;
 while(f>>a.group>>a.material){
  for(auto&p:a.points)f>>p.x>>p.y>>p.z;
  bridge.push_back(a);
 }
 if(bridge.empty())throw runtime_error("Bridge missing");
}
void drive(string scene){
 bool flight=scene=="cross",wide=scene=="bridge";
 double progress=wide?ease(u,0,.85):u;
 double distance=wide?71+69*progress:flight?54+21*progress:90-19*progress;
 double heading=rad(wide?35-15*progress:flight?12+23*progress:31-9*progress);
 double incline=rad(wide?34+8*progress:flight?36-11*progress:34+6*progress);
 double y=-55+104*u;
 V target={0,wide?12-16*progress:y+6,wide?10.:7.};
 V f={-sin(heading)*cos(incline),cos(heading)*cos(incline),-sin(incline)};
 V r={cos(heading),sin(heading),0},up=r.cross(f),eye=target-f*distance;
 double lens=wide?605:flight?548:609;
 double traffic[]={0,y,64-103*u,-108+96*u,1-94*u};
 struct Poly{double depth;col ink;array<V,4> p;};
 vector<Poly>draw;draw.reserve(bridge.size()/2);
 col inks[][3]={{K,N,R},{R,B,M},{M,L,I},{L,P,W},{B,M,I}};
 for(auto &a:bridge){
  auto q=a.points;V n=(q[1]-q[0]).cross(q[2]-q[0]).unit();
  V shift={0,traffic[a.group],0};
  if(n.dot(q[0]+shift-eye)>.0001)continue;
  double depth=0;bool clip=false;
  for(auto&v:q){
   V t=v+shift-eye;double z=t.dot(f);if(z<3){clip=true;break;}
   if(z>depth)depth=z;
   v={cx+12-lens*t.dot(r)/z,cy-lens*t.dot(up)/z,z};
  }
  if(clip)continue;
  int light=n.z>.5?2:n.x*.82-n.y*.47>.34?1:0;
  draw.push_back({depth,inks[a.material][light],q});
 }
 sort(draw.begin(),draw.end(),[](auto&a,auto&b){return a.depth>b.depth;});
 for(auto&a:draw){
  color(a.ink);cairo_move_to(c,a.p[0].x,a.p[0].y);
  for(int i=1;i<4;i++)cairo_line_to(c,a.p[i].x,a.p[i].y);
  cairo_close_path(c);cairo_fill(c);
 }
}
// Optical focus is applied to the photographed layers before the focal subject is exposed.
void defocus(int radius){
 if(radius<=0)return;
 radius=int(radius*density);
 cairo_surface_flush(s);static vector<unsigned char> b(pixels.size());
 for(int pass=0;pass<2;pass++){
  int a=pass?height:width,n=pass?width:height,stride=pass?width*4:4;
  auto&src=pass?b:pixels;auto&dst=pass?pixels:b;
  for(int j=0;j<n;j++){
   int base=pass?j*4:j*4*width;
   for(int ch=0;ch<3;ch++){
    auto sample=[&](int k){return int(src[base+stride*clamp(k,0,a-1)+ch]);};
    int sum=0;for(int i=-radius;i<=radius;i++)sum+=sample(i);
    for(int i=0;i<a;i++){
     dst[base+i*stride+ch]=sum/(2*radius+1);
     sum+=sample(i+1+radius)-sample(i-radius);
    }
   }
  }
 }
 cairo_surface_mark_dirty(s);
}
// Store print as vector shapes on the substrate until projection. Paper edges
// have real depth so the exposed side changes with the viewing angle.
void board(double x,double y,double z,double w,double h,double a,double k,col ink,int pages=4,double lift=0){
 cam.plane(x+4,y+8,z-pages-8,a,k,lift);
 for(int i=1;i<=6;i++)rect(-w/2-i,-h/2-i,w+2*i,h+2*i,K,6+i,.061);
 pop();
 for(int i=pages;i>0;i--){
  cam.plane(x,y,z-i,a,k,lift);rect(-w/2,-h/2,w,h,i%4==0?M:i%2?L:P,5);pop();
 }
 cam.plane(x,y,z,a,k,lift);rect(-w/2,-h/2,w,h,ink,5);
}
void card(double x,double y,double z,double a,double k,string label,string l1,string l2,col page,bool pen=false,double lift=0){
 board(x,y,z,304,201,a,k,page,3,lift);col ink=page==B?W:N;
 tx(-128,-59,label,1,20,ink==N?B:P,258);
 tx(-128,1,l1,2,37,ink,256);tx(-128,45,l2,2,37,ink,256);
 if(pen)pencil(-42+28*u,109-5*u,-4+6*u,.92);
 pop();
}
void ticket(double x,double y,double z,double k,double a,string label,string text,col paper=W,double lift=0){
 board(x,y,z,365,146,a,k,paper,3,lift);col ink=paper==W?N:W;
 for(int i=0;i<11;i++)circ(96,-63+12*i,2,paper==W?L:M);
 for(int i=0;i<13;i++)rect(115+i*4,-43,(i%3?1:3),86,ink);
 tx(-158,-30,label,1,20,paper==W?B:P,230);tx(-158,31,text,2,36,ink,235);pop();
}
double tw(string s,int f,double h){
 cairo_set_font_face(c,fonts[f]);cairo_set_font_size(c,h);Ext e;cairo_text_extents(c,s.c_str(),&e);return e.xa;
}
void inkReveal(double x,double y,string msg,double h,double maxw,double t){
 save();cairo_rectangle(c,x-3,y-h,(maxw+8)*t,h*1.5);cairo_clip(c);tx(x,y,msg,2,h,N,maxw);pop();
}
void planner(bool cost){
 cam={41-23*u,-12+9*u,.81+.05*u,14-27*u,-5+9*u};
 board(0,0,0,472,332,0,1,B,17);rect(-230,-160,227,320,P,5);rect(2,-160,228,320,W,5);
 tx(-208,-105,"Tuesday",2,37,N,183);
 rect(-218,-66,201,60,B,4);tx(-196,-27,"Work shift",1,25,W,160);
 rect(-218,4,201,60,L,4);tx(-196,43,"Visit",1,24,N);
 tx(34,-108,cost?"Before I go":"Appointment",1,21,B,179);
 double write=ease(u,.05,.52);
 inkReveal(34,-39,cost?"What will":"Can I get",34,181,min(1.,write*1.8));
 inkReveal(34,4,cost?"it cost?":"a ride?",34,181,max(0.,(write-.49)/.51));
 binding(0,-141,13,23);pop();
 cam.plane(0,0,12+18*(1-write));pencil(43+32*write,93+32*write,-31+23*write,.88);pop();
}
void computer(string v){
 bool keys=v=="keys",sample=v=="sample";
 double open=ease(u,.01,.57);
 cam={keys?55-12*u:66-10*u,(sample?-1.:1.)*(23-17*u),keys?.89:.94+.045*u,keys?24.:0.,keys?14.:37.};
 board(0,98,0,364,198,0,1,P,8);
 for(int j=0;j<5;j++)for(int i=0;i<14;i++){
  if(j==4&&i>3&&i<10)continue;
  double w=j==4&&i==3?163:21;
  rect(-166+i*24,-86+j*22,w,19,R,2);rect(-166+i*24,-89+j*22,w,17,N,2);
 }
 rect(-55,26,110,56,L,6);pop();
 // The lid and the keyboard share the same physical hinge.
 double lift=46+26*open;
 cam.plane(0,0,2,0,1,lift);rect(-183,-224,366,225,M,11);
 rect(-181,-222,362,223,K,10);rect(-169,-210,338,196,I,4);circ(0,-216,2,M);
 rect(-169,-210,338,44,B,2);
 tx(-149,-181,keys?"Project brief":sample?"Sample record":"Training record",1,20,W,304);
 rect(-150,-149,300,119,W,3);
 tx(-130,-102,keys?"Cloud security":sample?"Old role":"Who has",2,34,N,263);
 if(!keys)inkReveal(-130,-60,sample?"Access?":"access?",34,262,ease(u,.12,.51));
 pop();
 if(keys){
  double t=ease(u,.07,.58);
  card(-50-37*(1-t),126+102*(1-t),13+32*(1-t),14-9*t,.87,"Project brief","What needs","testing?",W,false,20);
 }
}
void folder(double x,double y,double z,double k,double a,col ink,string tag,string title,string sub,double pull=0,double lift=0){
 board(x,y,z,359,261,a,k,R,5);rect(-179,-158,171,46,R,6);tx(-161,-134,tag,1,18,W,149);pop();
 cam.plane(x,y,z+4,a,k);
 rect(-171,-122,341,218,L,7);
 rect(-157,-119-pull*97,314,227,I,5);rect(-162,-125-pull*97,321,227,W,5);
 if(pull>0){tx(-141,-87-pull*97,"For review",1,21,B);tx(-141,-43-pull*97,title,2,35,N,280);}
 pop();
 cam.plane(x-133*k*sin(rad(a)),y+133*k*cos(rad(a)),z+7,a,k,-lift);
 double top=-245+42*pull;
 rect(-182,top,364,-top,ink,8);col fg=ink==B||ink==R?W:N;
 if(pull<=0)tx(-155,top+44,tag,1,20,fg==N?N:P,280);
 tx(-155,top+(sub.empty()?84:110),pull>0?sub:title,2,38,fg,309);
 if(pull<=0)tx(-155,top+157,sub,2,38,fg,288);
 pop();
}
void badge(){
 double reveal=ease(u,.1,.69);
 cam={33-14*u,-15+18*u,1.01-.16*u,9-12*u,0};
 folder(98,-25,0,.71,-1,B,"Training","Sample record","",0,6);
 defocus(int(3*(1-reveal)));
 board(-41-103*reveal,-35+98*reveal,26,216,281,23-17*reveal,.91,P,7);
 rect(-21,-405,42,282,M);rect(-16,-405,32,274,B);
 rect(-103,-134,206,269,W,8);rect(-33,-118,66,14,N,7);
 rect(-16,-183,32,74,M,5);rect(-11,-180,22,66,I,3);
 tx(-85,-53,"Training access",1,20,B,172);
 tx(-85,0,"Staff",2,40,N);tx(-85,36,"Role change",1,21,R);
 for(int i=0;i<36;i++)rect(-84+i*4.75,75,i%3?2:3.5,34,B);
 pop();
}
void notebook(bool ai){
 cam={40-18*u,ai?17-12*u:-16+13*u,1.01,22-40*u,14};
 board(0,0,0,345,331,0,1,W,19);binding(-153,-143,13,24);
 tx(-119,-106,ai?"AI governance":"Access test",1,21,B,255);
 tx(-119,-38,ai?"Request":"Expected",2,39,N,262);
 inkReveal(-119,10,ai?"a review":"Observed",39,262,ease(u,.09,.47));
 rect(-119,55,247,58,L,4);tx(-100,93,"Review",1,23,N);pop();
 cam.plane(0,0,10);pencil(-61+18*u,133+21*u,-14+10*u,1);pop();
}
void reports(bool outlook,bool close){
 double reveal=ease(u,.14,.77);
 cam={36-19*u,(close?1:-1)*(16-12*u),close?.83+.03*u:.94-.075*u,close?27.:0.,close?-9.:-3.};
 board(0,0,0,299,388,0,1,B,21);
 if(outlook){
  static ptr cover=nullptr;
  if(!cover){
   ifstream f("prep/edition.webp",ios::binary);
   vector<unsigned char>v((istreambuf_iterator<char>(f)),{});int a,b;
   auto data=WebPDecodeBGRA(v.data(),v.size(),&a,&b);
   if(!data)throw runtime_error("Cover missing");
   cover=cairo_image_surface_create_for_data(data,0,a,b,a*4);
  }
  save();mv(-149.5,-194);sc(299./1275,388./1650);cairo_set_source_surface(c,cover,0,0);cairo_paint(c);pop();
 }else{
  rect(-149,-194,16,388,R,5);mark(-108,-149,21,W);
  tx(-109,-51,"SozoRock",2,39,W);tx(-109,-4,"Security",2,48,W);tx(-109,44,"Review",2,48,W);tx(-109,139,"No. 1",1,26,P);
 }
 pop();
 if(close&&!outlook)card(-67-33*reveal,122,30,-21+8*reveal,.82,"Service review","Who can","confirm?",W);
 if(!close){
  double slide=ease(u,.39,.93);
  card(74,612-493*slide,35,-3-14*slide,.83,outlook?"US payrolls":"Review log",outlook?"Health care":"Who takes",outlook?"and jobs":"the lead?",I);
 }
}
void chart(string v){
 bool gap=v=="gap",pay=v=="pay";
 double a=ease(elapsed,0,.43),b=ease(elapsed,.15,.58);
 double square=ease(u,0,.53);
 cam={12-12*square,-4+4*square,.95+.05*square,0,10};board(0,0,0,418,277,0,1,I,6);
 if(pay){
  tx(-178,-85,"Net US payroll gains",1,24,N);
  tx(-178,-36,"Health care",1,21,N);tx(111,-36,"42.6%",1,21,B);
  rect(-178,-21,354*.426*a,24,B);
  tx(-178,56,"All other sectors",1,21,N);tx(111,56,"57.4%",1,21,N);rect(-178,71,354*.574*b,24,R);
 }else{
  tx(-178,-89,"Example",1,22,B);tx(-178,-33,"Time needed",1,21,N);tx(76,-33,"53 years",1,21,N);
  rect(-178,-18,354.*50/53,27,B);rect(-178+354.*50/53,-18,354.*3/53*(gap?1:a),27,M);
  if(gap){tx(-178,61,"Time available",1,21,N);tx(91,61,"8 years",1,21,N);rect(-178,77,354.*8/53*a,25,R);}
  else inkReveal(-178,86,"50 + 3 = 53",2*21,274,ease(u,.25,.67));
 }pop();
}
void scene(string v){
 double a=ease(u,.01,.57),b=ease(u,.23,.73),m=1-a;
 cam={35-19*u,-13+19*u,.94-.035*u,0,2};
 if(v=="planner"||v=="day")planner(v=="day");
 else if(v=="ride"||v=="bridge"||v=="cross"){
  drive(v);
  if(v=="ride"){
   double t=ease(u,.15,.7);
   defocus(int(2*(1-t)));
   cam={22-9*u,-11+7*u,.93,0,0};
   ticket(-16+21*t,56+52*t,14,.99,-3+9*t,"Tuesday","A ride to care",W);
  }
 }
 else if(v=="laptop"||v=="sample"||v=="keys")computer(v);
 else if(v=="identity")badge();
 else if(v=="evidence"||v=="review")notebook(v=="review");
 else if(v=="bus"||v=="ride2"){
  bool ret=v=="ride2";
  ticket(-32-7*u,ret?54:-66,0,1.02,ret?-10:-8,ret?"Tuesday":"Appointment",ret?"Appointment":"Tuesday",ret?B:W);
  defocus(int(3*m));
  ticket(31+19*m,(ret?-1:1)*(86-115*m),12+53*m,1.03,11-7*m,ret?"Return trip":"Bus ticket",ret?"Getting home":"Next arrival",ret?W:B,10*m);
 }
 else if(v=="visit"){
  cam={37-28*u,-13+15*u,.89-.03*u,0,-3};
  ticket(-59,-115-31*m,0,.87,-4,"Visit","Tuesday",B);
  card(77+9*m,0,19,7,.82,"Record","Access","review",P);
  ticket(-31,131+53*(1-b),38,.90,-4,"Forum","Who decides?");
 }
 else if(v=="folder"||v=="application"){
  bool health=v=="folder";
  folder(0,4,0,1.04,-4,B,health?"Health Access":"Example",health?"Licensed":"Course",health?"providers":"application",0,14*m+5);
 }
 else if(v=="question"||v=="privacy"){
  bool health=v=="privacy";
  cam={32-19*u,health?-17+16*u:16-14*u,1.04-.08*u,0,29};
  folder(0,10,0,1,0,L,health?"Example":"Course",health?"Health record":"Application",health?"50 years":"Who checked?",.001+.999*a,20*a);
 }
 else if(v=="cohort"||v=="archive"){
  bool cloud=v=="cohort";
  cam={34-14*u,12-17*u,.95-.07*u,0,0};
  folder(-58+80*m,-83+79*m,0,.87,-9,M,cloud?"Project":"Copy",cloud?"Cloud security":"Encrypted","",0,3);
  folder(47-46*m,83-64*m,25,.87,7,B,cloud?"University":"Original",cloud?"Academic":"Health record",cloud?"oversight":"",0,7*a);
 }
 else if(v=="file"||v=="drawer"){
  bool close=v=="drawer";
  double spread=close?1-.88*ease(u,.36,.84):.96+.04*a;
  cam={22-13*u,close?8-8*a:-8+10*u,.78+.007*u,21-39*u,0};
  folder(-51*spread,-148*spread,0,.70,-2,M,"Business","Trade secret","",0,8);
  folder(0,0,19,.75,1,L,"Agency","Public record","",0,7);
  folder(56*spread,144*spread,39,.8,2,B,"Personal","Health record","",0,7);
 }
 else if(v=="voices"){
  cam={23-10*u,-13+19*u,.88,0,6};
  card(-83,-122-40*m,0,-8,.75,"Student","Who","decides?",P);
  card(105+51*m,0,12,10,.75,"Educator","Who","checks?",B);
  card(-58,131+36*m,24,-5,.75,"Worker","Who can","appeal?",W);
 }
 else if(v=="cards"||v=="prep"||v=="appeal"||v=="mentor"||v=="ask"){
  string label="Appointment",x="When can",y="I come in?",cap="AI & Society",p="Who gets",q="to decide?";
  if(v=="prep"){label="For my visit";x="Can I get";y="help?";cap="Questions";p="What should";q="I bring?";}
  if(v=="mentor"){label="Test";x="Change";y="made";cap="Mentor review";p="Did the";q="change work?";}
  if(v=="appeal"){label="Application";x="Decision";y="pending";cap="Request";p="Can I ask for";q="a review?";}
  if(v=="ask"){label="Application";x="Course";y="review";cap="Who Decides?";p="My question";q="is …";}
  int dir=v=="appeal"||v=="ask"?-1:1;
  cam={35-19*u,dir*(-14+20*u),v=="prep"?.92:.91,0,-2};
  card(-dir*53,-71,0,-dir*9,1.02,label,x,y,L);
  defocus(int(2*a));
  card(dir*(34+12*m),67+(v=="ask"?0:36*m),27+27*m,dir*(9-3*a),1.08,cap,p,q,W,true,13*m);
 }
 else if(v=="pay"||v=="change"||v=="gap")chart(v);
 else if(v=="issue"||v=="edition"||v=="confirm"||v=="edition2")reports(v[0]=='e',v=="confirm"||v=="edition2");
 else if(v=="clock"){
  card(17,-72,0,-6,1.04,"Security update","Who can","act?",P);defocus(int(3*a));
  board(-12,113-22*a,33,362,222,6,.99,R,12,13*m);
  rect(-164,-98,328,194,N,9);tx(0,-49,"Reported attempts",1,22,P,289,true);
  for(int i=0;i<2;i++){int x=-146+i*150;rect(x,-23,142,92,I,5);tx(x+71,39,i?"a day":"Under",2,40,N,119,true);}
  pop();
 }
 else throw runtime_error("Unknown scene "+v);
}
vector<string> lines(string text,double maxw,int face,double size){
 istringstream in(text);vector<string> result;string word,line;
 while(in>>word){
  string add=line.empty()?word:line+" "+word;
  if(tw(add,face,size)>maxw&&!line.empty()){result.push_back(line);line=word;}
  else line=add;
 }
 if(!line.empty())result.push_back(line);
 return result;
}
void typography(const Shot& shot,const Timing& t){
 string name=shot.title;
 mark(52,49,26,W);
 auto h=lines(name,399,2,50);

 if(name=="The SozoRock Foundation")h={"The SozoRock","Foundation"};
 if(name=="SozoRock Security Review, No. 1")h={"SozoRock","Security Review,","No. 1"};
 if(name=="Cybersecurity for health systems")h={"Cybersecurity","for health systems"};
 if(name=="SozoRock Outlook")h={"SozoRock","Outlook"};
 if(name=="Try the Shelf Life Test")h={"Try the","Shelf Life Test"};
 if(name=="Who provides care?")h={"Who provides","care?"};
 if(name=="The Shelf Life Test")h={"The Shelf","Life Test"};
 if(name=="43% of net jobs added")h={"43% of net","jobs added"};
 double y=242-27*(h.size()-1)-14*(!shot.source.empty())-10*t.shift;
 for(auto&line:h){tx(52,y,line,2,50,W,398);y+=55;}
 for(auto&line:lines(shot.source,shot.scene=="pay"?274:381,0,19)){tx(53,y-14,line,0,19,P,388);y+=24;}
 if(withCaptions && t.cue>=0){
  string sub=captions.at(t.cue);
  int cut=0;double score=1e8;
  if(tw(sub,0,28)>825){
   for(int i=0;i<(int)sub.size();i++)if(sub[i]==' '){
    double a=tw(sub.substr(0,i),0,28),b=tw(sub.substr(i+1),0,28);
    double cost=abs(a-b)+(max(a,b)>830?1e4:0);
    if(string(",.?").find(sub[i-1])!=string::npos)cost-=90;
    if(cost<score){score=cost;cut=i;}
   }
  }
  rect(0,430,960,110,N);
  if(cut){tx(480,463,sub.substr(0,cut),0,28,W,839,true);tx(480,497,sub.substr(cut+1),0,28,W,839,true);}
  else tx(480,480,sub,0,28,W,839,true);
 }
}
void heroText(){
 if(portrait){
  mark(44,72,31,W);
  tx(43,229,"Healthier",2,53,W);tx(43,285,"communities.",2,53,W);
  tx(43,343,"Stronger systems.",2,53,W,450);
  tx(43,401,"A say in what’s next.",2,53,W,454);
 }else{
  mark(52,49,26,W);
  tx(52,216,"Healthier communities.",2,43,W,427);
  tx(52,270,"Stronger systems.",2,43,W,427);
  tx(52,324,"A say in what’s next.",2,43,W,427);
 }
}
void social(const Shot& shot,const Timing& t){
 bool tall=format=="vertical",square=format=="square";
 double x=tall?49:35,mid=tall?250:270,span=tall?409:470;
 double brand=tall?134:square?32:42;
 double type=tall?39:square?30:35;
 double center=tall?445:square?272:328;
 double scale=tall?.84:square?.62:.77;
 double baseline=tall?663:square?441:534;
 // Maintain a clear area for player chrome. Reproject the object before
 // text composition. No pixels are cropped from a finished landscape film.
 save();mv(mid,center);sc(scale,scale);mv(-710,-215);
 cairo_rectangle(c,462,0,498,430);cairo_clip(c);scene(shot.scene);pop();
 tx(x,brand,"The SozoRock Foundation",1,tall?18:16,L,span);
 double hY=brand+type+9-t.shift*5;
 auto heading=lines(shot.title,span,2,type);
 if(shot.scene=="issue" && !square)heading={"SozoRock Security","Review, No. 1"};
 for(auto &line:heading){tx(x,hY,line,2,type,W,span);hY+=type*1.05;}
 if(!shot.source.empty()){
  double y=hY-type+.5+(tall?22:18);
  tx(x,y,shot.source,0,tall?17:16,P,span);
 }
 if(t.cue>=0){
  auto cue=captions.at(t.cue);
  double size=tall?26:square?21:23;
  auto body=lines(cue,span,0,size);
  while(body.size()>3){size-=.5;body=lines(cue,span,0,size);}
  // Balance words between lines. Avoid leaving a lone word at the end.
  for(int j=int(body.size())-1;j>0;j--){
   while(true){
    auto &a=body[j-1],&b=body[j];auto at=a.rfind(' ');
    if(at==string::npos)break;
    string left=a.substr(0,at),right=a.substr(at+1)+" "+b;
    if(tw(right,0,size)>span||abs(tw(left,0,size)-tw(right,0,size))>=abs(tw(a,0,size)-tw(b,0,size)))break;
    a=left;b=right;
   }
  }
  for(auto &line:body){tx(mid,baseline,line,0,size,W,span,true);baseline+=size*1.23;}
 }
}
void render(int frame,bool hero){
 const auto&t=timings.at(frame);
 u=t.u;
 auto&shot=*find_if(shots.begin(),shots.end(),[&](const Shot&v){return frame<v.last;});
 elapsed=(frame-shot.first)/24.;
 rect(0,0,width,height,N);
 if(hero){country(frame);if(withTitles)heroText();}
 else if(format=="vertical"||format=="square"||format=="feed")social(shot,t);
 else{
  save();cairo_rectangle(c,462,0,498,430);cairo_clip(c);scene(shot.scene);pop();
  typography(shot,t);
 }
 cairo_surface_flush(s);
}
int main(int argc,char**argv){
 if(argc<3)return 1;
 string code=argv[1];format=argv[2];
 portrait=format=="portrait"||format=="mobile";
 if(portrait&&code!="F1")return 2;
 if(format=="portrait"||format=="landscape")density=1;
 else if(format=="mobile")density=720./540;
 else if(format=="desktop")density=1.5;
 else if(format=="site"||format=="wide"||format=="vertical"||format=="feed"||format=="square"||format=="hero"||format=="heroPhone")density=2;
 else return 2;
 portrait=portrait||format=="heroPhone";
 withTitles=format!="desktop"&&format!="mobile";
 withCaptions=format!="site";
 bool narrow=portrait||format=="vertical"||format=="square"||format=="feed";
 logicalHeight=portrait||format=="vertical"?960:format=="feed"?675:540;
 width=lround((narrow?540:960)*density);height=lround(logicalHeight*density);
 bool hero=code=="F1";
 if(hero)readMap();else if(code=="F2"||code=="F3")readRoad();
 FT_Init_FreeType(&lib);int k=0;
 for(auto f:{"sans","bold","serif","italic"}){
  ptr face;string n="fonts/"+string(f)+".ttf";if(FT_New_Face(lib,n.c_str(),0,&face))return 5;
  fonts[k++]=cairo_ft_font_face_create_for_ft_face(face,0);
 }
 string root="prep/"+code;
 ifstream plan(root+".txt"),timing(root+".timing"),subs(root+".lines");
 Timing t;string line;
 while(timing>>t.u>>t.shift>>t.cue)timings.push_back(t);
 while(getline(subs,line))captions.push_back(line);
 while(getline(plan,line)){
  stringstream st(line);Shot shot;string a,b;
  getline(st,a,'|');getline(st,b,'|');getline(st,shot.scene,'|');getline(st,shot.title,'|');getline(st,shot.source);
  shot.first=24*stoi(a);shot.last=24*stoi(b);shots.push_back(shot);
 }
 if(shots.empty()||timings.size()!=size_t(shots.back().last))return 6;
 pixels.resize(width*height*4);s=cairo_image_surface_create_for_data(pixels.data(),0,width,height,width*4);
 c=cairo_create(s);ptr options=cairo_font_options_create();
 cairo_font_options_set_hint_style(options,1);cairo_font_options_set_hint_metrics(options,1);
 cairo_set_font_options(c,options);cairo_font_options_destroy(options);
 cairo_set_line_join(c,1);sc(density,density);
 if(argc==4&&string(argv[3])=="proof"){
  for(auto&shot:shots){
   for(auto i:{shot.first,shot.last-1}){
    render(i,hero);
    cairo_surface_write_to_png(s,("testing/"+code+"-"+format+"-"+shot.scene+(i==shot.first?"a":"z")+".png").c_str());
   }
   render((shot.first+shot.last)/2,hero);
   cairo_surface_write_to_png(s,("proof/"+code+"-"+format+"-"+shot.scene+".png").c_str());
  }
 }else for(size_t i=0;i<timings.size();i++){
  render(i,hero);
  if(fwrite(pixels.data(),1,pixels.size(),stdout)!=pixels.size())return 7;
 }
 cairo_destroy(c);cairo_surface_destroy(s);
}
