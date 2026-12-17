import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

const C = { ink: "#17352b", green: "#216b4a", mint: "#d9f1e3", cream: "#f7f5ef", white: "#ffffff", muted: "#647067", line: "#d9e0d8", orange: "#f2a65a" };
const routes = [
  { id: "1", name: "Willow Loop", from: "Willow Court", to: "Cedar Arcade", line: "Sample Line A", fare: "Demo fare: KSh 50", seats: "4 sample seats", time: "5 min sample wait" },
  { id: "2", name: "Cedar Connector", from: "Cedar Arcade", to: "Maple Square", line: "Sample Line B", fare: "Demo fare: KSh 40", seats: "7 sample seats", time: "9 min sample wait" },
  { id: "3", name: "Pine Shuttle", from: "Pine Station", to: "Willow Court", line: "Sample Line C", fare: "Demo fare: KSh 60", seats: "2 sample seats", time: "12 min sample wait" },
];
const tabs = [["Home", "H"], ["Routes", "R"], ["Requests", "Q"], ["Profile", "P"]];

function Button({ children, onPress, secondary = false, style }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.button, secondary && styles.buttonSecondary, pressed && { opacity: .76 }, style]}><Text style={[styles.buttonText, secondary && styles.buttonSecondaryText]}>{children}</Text></Pressable>;
}
function Card({ children, style }) { return <View style={[styles.card, style]}>{children}</View>; }
function Label({ children }) { return <Text style={styles.label}>{children}</Text>; }
function RouteSketch({ line = "A" }) {
  return <View style={styles.map}><View style={[styles.street, { top: "25%", transform: [{ rotate: "-12deg" }] }]} /><View style={[styles.street, { top: "62%", transform: [{ rotate: "10deg" }] }]} /><View style={[styles.streetV, { left: "42%" }]} /><View style={styles.routeLine} /><View style={styles.stopOne} /><View style={styles.stopTwo} /><View style={styles.lineBadge}><Text style={styles.lineBadgeText}>LINE {line}</Text></View><Text style={styles.mapNote}>ILLUSTRATION - NOT LIVE GPS</Text></View>;
}

export default function QuickMatatuWebDemo() {
  const [tab, setTab] = useState("Home");
  const [pickup, setPickup] = useState("Willow Court");
  const [destination, setDestination] = useState("Cedar Arcade");
  const [query, setQuery] = useState("");
  const [requests, setRequests] = useState([]);
  const [notice, setNotice] = useState("");
  const matched = useMemo(() => routes.filter((route) => (route.name + " " + route.from + " " + route.to + " " + route.line).toLowerCase().includes(query.toLowerCase())), [query]);
  const routeMatch = routes.find((route) => route.from.toLowerCase() === pickup.toLowerCase() && route.to.toLowerCase() === destination.toLowerCase()) || routes[0];

  function requestRide(route) {
    const item = { id: String(Date.now()), route: route.name, from: pickup.trim() || route.from, to: destination.trim() || route.to, status: "Pending in this demo" };
    setRequests((items) => [item, ...items]);
    setNotice("Request saved in browser memory only. No driver was contacted.");
    setTab("Requests");
  }
  function cancelRequest(id) {
    setRequests((items) => items.filter((item) => item.id !== id));
    setNotice("Demo request removed from memory.");
  }

  return <View style={styles.root}>
    <View style={styles.shell}>
      <View style={styles.status}><Text style={styles.statusText}>9:41</Text><Text style={styles.statusText}>DEMO WEB</Text></View>
      <View style={styles.topbar}><View><Text style={styles.brand}>QuickMatatu</Text><Text style={styles.eyebrow}>YOUR SAMPLE RIDE BOARD</Text></View><View style={styles.demoPill}><Text style={styles.demoText}>DEMO</Text></View></View>
      <ScrollView key={tab} style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {!!notice && <Pressable onPress={() => setNotice("")} style={styles.notice}><Text style={styles.noticeText}>{notice}  (tap to dismiss)</Text></Pressable>}
        {tab === "Home" && <>
          <Text style={styles.greeting}>Where to next?</Text><Text style={styles.subheading}>A fictional commuter dashboard. All route data is sample data.</Text>
          <Card style={styles.searchCard}><Label>PLAN A SAMPLE RIDE</Label><Text style={styles.fieldLabel}>FROM</Text><TextInput value={pickup} onChangeText={setPickup} style={styles.input} accessibilityLabel="Pickup" placeholder="Sample pickup" placeholderTextColor={C.muted} /><Text style={styles.fieldLabel}>TO</Text><TextInput value={destination} onChangeText={setDestination} style={styles.input} accessibilityLabel="Destination" placeholder="Sample destination" placeholderTextColor={C.muted} /><Button onPress={() => { setQuery(""); setTab("Routes"); }}>Find sample rides</Button></Card>
          <View style={styles.sectionHead}><Label>SUGGESTED FOR YOU</Label><Text style={styles.samplePill}>SAMPLE</Text></View>
          <Card style={styles.rideCard}><RouteSketch /><View style={styles.rideInfo}><View style={styles.rowBetween}><Text style={styles.cardTitle}>{routeMatch.name}</Text><Text style={styles.routeTag}>{routeMatch.line}</Text></View><Text style={styles.routeText}>{routeMatch.from}  to  {routeMatch.to}</Text><View style={styles.facts}><View><Text style={styles.factValue}>{routeMatch.time.replace(" sample wait", "")}</Text><Text style={styles.factLabel}>SAMPLE WAIT</Text></View><View><Text style={styles.factValue}>{routeMatch.fare.replace("Demo fare: ", "")}</Text><Text style={styles.factLabel}>SAMPLE FARE</Text></View><View><Text style={styles.factValue}>{routeMatch.seats.replace(" sample seats", "")}</Text><Text style={styles.factLabel}>SAMPLE SEATS</Text></View></View><Button onPress={() => requestRide(routeMatch)}>Request sample ride</Button></View></Card>
          <Card style={styles.infoCard}><Label>WEB DEMO</Label><Text style={styles.infoText}>Map, GPS, driver tracking, notifications, and real bookings are not active here. Try a sample request; it stays in this page until reload.</Text></Card>
        </>}
        {tab === "Routes" && <>
          <Text style={styles.pageTitle}>Sample routes</Text><Text style={styles.subheading}>Search and edit the trip fields. These are invented demo locations.</Text>
          <TextInput value={query} onChangeText={setQuery} style={styles.input} accessibilityLabel="Search routes" placeholder="Search routes" placeholderTextColor={C.muted} />
          {matched.map((route, index) => <Card key={route.id} style={styles.routeCard}><RouteSketch line={String.fromCharCode(65 + index)} /><View style={styles.routeInfo}><View style={styles.rowBetween}><Text style={styles.cardTitle}>{route.name}</Text><Text style={styles.routeTag}>{route.line}</Text></View><Text style={styles.routeText}>{route.from}  to  {route.to}</Text><View style={styles.rowBetween}><Text style={styles.muted}>{route.time}</Text><Text style={styles.fare}>{route.fare.replace("Demo fare: ", "")}</Text></View><Button secondary onPress={() => requestRide(route)}>Make sample request</Button></View></Card>)}
          {!matched.length && <Card><Text style={styles.muted}>No sample routes match that search. Try another term.</Text></Card>}
        </>}
        {tab === "Requests" && <>
          <Text style={styles.pageTitle}>My requests</Text><Text style={styles.subheading}>Nothing here is sent to a real driver or service.</Text>
          {requests.length ? requests.map((item) => <Card key={item.id} style={styles.requestCard}><View style={styles.rowBetween}><Text style={styles.cardTitle}>{item.route}</Text><Text style={styles.pending}>DEMO</Text></View><Text style={styles.routeText}>{item.from}  to  {item.to}</Text><Text style={styles.muted}>{item.status}</Text><Button secondary onPress={() => cancelRequest(item.id)}>Remove request</Button></Card>) : <Card style={styles.emptyCard}><Text style={styles.emptyTitle}>No sample requests yet</Text><Text style={styles.muted}>Create one from Home or Routes. It will only exist in browser memory.</Text><Button onPress={() => setTab("Home")}>Plan a sample ride</Button></Card>}
        </>}
        {tab === "Profile" && <>
          <Text style={styles.pageTitle}>Demo profile</Text><Text style={styles.subheading}>A ready session with made-up details.</Text>
          <Card style={styles.profileCard}><View style={styles.avatar}><Text style={styles.avatarText}>DR</Text></View><Text style={styles.profileName}>Demo Rider</Text><Text style={styles.muted}>Commuter - sample account</Text></Card>
          <Card style={styles.infoCard}><Label>PRIVACY</Label><Text style={styles.infoText}>This showcase uses no account, email, location permission, backend, or persistent storage. Reloading clears your sample requests.</Text></Card>
          <Card style={styles.infoCard}><Label>NATIVE FEATURES</Label><Text style={styles.infoText}>Live maps, driver GPS, push alerts, and real bookings are available only in the Android app.</Text></Card>
        </>}
      </ScrollView>
      <View style={styles.tabbar}>{tabs.map(([name, icon]) => <Pressable key={name} accessibilityRole="button" accessibilityLabel={name} onPress={() => { setTab(name); setNotice(""); setQuery(""); }} style={styles.tab}><Text style={[styles.tabIcon, tab === name && styles.tabActive]}>{icon}</Text><Text style={[styles.tabLabel, tab === name && styles.tabActive]}>{name}</Text></Pressable>)}</View>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  root:{flex:1,minHeight:"100%",backgroundColor:C.cream,alignItems:"center"},shell:{flex:1,width:"100%",maxWidth:440,backgroundColor:C.cream,overflow:"hidden"},
  status:{height:32,paddingHorizontal:22,paddingTop:8,flexDirection:"row",justifyContent:"space-between"},statusText:{color:C.ink,fontSize:12,fontWeight:"700"},
  topbar:{paddingHorizontal:20,paddingTop:10,paddingBottom:14,flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottomWidth:1,borderBottomColor:C.line},
  brand:{color:C.ink,fontSize:20,fontWeight:"900",letterSpacing:-.5},eyebrow:{color:C.muted,fontSize:9,fontWeight:"800",letterSpacing:1.1,marginTop:3},
  demoPill:{borderColor:"#91c8a4",borderWidth:1,backgroundColor:C.mint,borderRadius:20,paddingVertical:6,paddingHorizontal:10},demoText:{color:C.green,fontSize:10,fontWeight:"900",letterSpacing:1},
  scroll:{flex:1},content:{paddingHorizontal:17,paddingTop:17,paddingBottom:26},greeting:{color:C.ink,fontSize:27,fontWeight:"900",letterSpacing:-.7},pageTitle:{color:C.ink,fontSize:27,fontWeight:"900",letterSpacing:-.6,marginBottom:4},
  subheading:{color:C.muted,fontSize:13,lineHeight:19,marginBottom:15},card:{backgroundColor:C.white,borderWidth:1,borderColor:C.line,borderRadius:18,padding:15,marginBottom:13},
  searchCard:{marginTop:4},label:{color:C.muted,fontSize:10,fontWeight:"900",letterSpacing:1.1},fieldLabel:{color:C.muted,fontSize:9,fontWeight:"900",letterSpacing:.9,marginTop:11,marginBottom:5},
  input:{backgroundColor:"#fbfcfa",color:C.ink,borderColor:C.line,borderWidth:1,borderRadius:11,minHeight:44,paddingHorizontal:12,fontSize:13},
  button:{backgroundColor:C.green,borderRadius:12,minHeight:43,paddingVertical:11,paddingHorizontal:13,alignItems:"center",justifyContent:"center",marginTop:11},
  buttonSecondary:{backgroundColor:"#f5f8f4",borderWidth:1,borderColor:C.line},buttonText:{color:C.white,fontSize:12,fontWeight:"900"},buttonSecondaryText:{color:C.ink},
  sectionHead:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:7,marginBottom:9},samplePill:{color:C.green,backgroundColor:C.mint,paddingHorizontal:8,paddingVertical:4,borderRadius:10,fontSize:9,fontWeight:"900"},
  rideCard:{padding:0,overflow:"hidden"},map:{height:116,backgroundColor:"#dcece2",overflow:"hidden",position:"relative",borderTopLeftRadius:17,borderTopRightRadius:17},
  street:{position:"absolute",left:"-10%",width:"120%",height:9,borderRadius:20,backgroundColor:"#c4d8cb"},streetV:{position:"absolute",top:"5%",width:7,height:"90%",borderRadius:20,backgroundColor:"#c4d8cb"},
  routeLine:{position:"absolute",top:"53%",left:"13%",width:"72%",height:4,borderRadius:8,backgroundColor:C.green,transform:[{rotate:"-10deg"}]},
  stopOne:{position:"absolute",left:"10%",top:"43%",width:15,height:15,borderRadius:8,backgroundColor:C.orange,borderWidth:2,borderColor:C.white},
  stopTwo:{position:"absolute",right:"14%",top:"37%",width:15,height:15,borderRadius:8,backgroundColor:C.green,borderWidth:2,borderColor:C.white},
  lineBadge:{position:"absolute",left:10,bottom:9,backgroundColor:C.white,borderRadius:8,paddingHorizontal:8,paddingVertical:5},lineBadgeText:{color:C.green,fontSize:9,fontWeight:"900"},
  mapNote:{position:"absolute",right:8,bottom:8,color:C.muted,fontSize:7,fontWeight:"900"},
  rideInfo:{padding:14},rowBetween:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},cardTitle:{color:C.ink,fontSize:14,fontWeight:"900"},
  routeTag:{color:C.green,fontSize:10,fontWeight:"900"},routeText:{color:C.muted,fontSize:12,marginTop:5},facts:{flexDirection:"row",justifyContent:"space-between",marginTop:14},
  factValue:{color:C.ink,fontSize:12,fontWeight:"900"},factLabel:{color:C.muted,fontSize:8,fontWeight:"800",letterSpacing:.4,marginTop:4},fare:{color:C.green,fontSize:11,fontWeight:"900"},
  infoCard:{backgroundColor:C.mint,borderColor:"#c6e2cf"},infoText:{color:C.ink,fontSize:12,lineHeight:18,marginTop:7},routeCard:{padding:0,overflow:"hidden"},routeInfo:{padding:14},
  requestCard:{borderLeftWidth:4,borderLeftColor:C.orange},pending:{color:"#9a5e22",fontSize:9,fontWeight:"900",letterSpacing:.7},emptyCard:{alignItems:"center",paddingVertical:24},
  emptyTitle:{color:C.ink,fontSize:16,fontWeight:"900",marginBottom:6},profileCard:{alignItems:"center",paddingVertical:22},avatar:{width:62,height:62,borderRadius:32,backgroundColor:C.mint,alignItems:"center",justifyContent:"center",marginBottom:10},
  avatarText:{color:C.green,fontSize:19,fontWeight:"900"},profileName:{color:C.ink,fontSize:18,fontWeight:"900",marginBottom:4},
  tabbar:{minHeight:64,paddingBottom:8,paddingTop:7,paddingHorizontal:4,backgroundColor:C.white,borderTopColor:C.line,borderTopWidth:1,flexDirection:"row",justifyContent:"space-around"},
  tab:{flex:1,alignItems:"center",gap:3},tabIcon:{color:C.muted,fontSize:16,fontWeight:"900"},tabLabel:{color:C.muted,fontSize:9,fontWeight:"800"},tabActive:{color:C.green},
  notice:{backgroundColor:C.mint,padding:10,borderRadius:10,marginBottom:14},noticeText:{color:C.green,fontSize:11,fontWeight:"800"},
});
