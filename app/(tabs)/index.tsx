import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  // Sample world data
  const worldList = [
    {
      name: "Alpha World",
      version: "v1.20.81.2",
      players: "4/5 players",
      host: "liteamaze",
      isOnline: true
    },
    {
      name: "Beta Testing World",
      version: "v1.19.2.1", 
      players: "2/8 players",
      host: "developer123",
      isOnline: true
    },
    {
      name: "Creative Build",
      version: "v1.20.81.2",
      players: "1/10 players",
      host: "builder99",
      isOnline: false
    }
  ];

  return (
    <>
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
        headerImage={
          <Image
            source={require('@/assets/images/partial-react-logo.png')}
            style={styles.reactLogo}
          />
        }>
        
        {/* Header with menu and login buttons */}
        <ThemedView style={styles.header}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => setSidebarVisible(true)}>
            <ThemedText style={styles.menuButtonText}>☰</ThemedText>
          </TouchableOpacity>
          <ThemedView style={styles.titleContainer}>
            <ThemedText type="title">Arcio MHC</ThemedText>
            <HelloWave />
          </ThemedView>
          <TouchableOpacity 
            style={styles.loginButton}
            onPress={() => setShowLogin(true)}>
            <ThemedText style={styles.loginButtonText}>Login</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* FIXED: Host World Button - Changed from red to vibrant green */}
        <TouchableOpacity style={styles.hostWorldButton}>
          <ThemedText style={styles.hostWorldButtonText}>Host World</ThemedText>
        </TouchableOpacity>

        {/* FIXED: Versions Button - Changed from red to dark gray/blue */}
        <TouchableOpacity style={styles.versionsButton}>
          <ThemedText style={styles.versionsButtonText}>Versions</ThemedText>
        </TouchableOpacity>

        {/* FIXED: World List with proper styling */}
        <ThemedView style={styles.worldListContainer}>
          <ThemedText type="subtitle" style={styles.worldListTitle}>Available Worlds</ThemedText>
          <ScrollView style={styles.worldScrollView}>
            {worldList.map((world, index) => (
              <ThemedView key={index} style={styles.worldItem}>
                <ThemedView style={styles.worldHeader}>
                  <ThemedText style={styles.worldName}>{world.name}</ThemedText>
                  <TouchableOpacity style={styles.joinButton}>
                    <ThemedText style={styles.joinButtonText}>Join</ThemedText>
                  </TouchableOpacity>
                </ThemedView>
                <ThemedView style={styles.worldDetails}>
                  {/* FIXED: Version and player count now use lighter gray/blue */}
                  <ThemedText style={styles.worldVersion}>{world.version}</ThemedText>
                  <ThemedText style={styles.worldPlayers}>{world.players}</ThemedText>
                  <ThemedView style={styles.hostContainer}>
                    {/* FIXED: Added green dot for online status */}
                    {world.isOnline && <View style={styles.onlineDot} />}
                    <ThemedText style={styles.hostName}>{world.host}</ThemedText>
                  </ThemedView>
                </ThemedView>
              </ThemedView>
            ))}
          </ScrollView>
        </ThemedView>
      </ParallaxScrollView>

      {/* FIXED: Sidebar with corrected icon spacing and logout styling */}
      <Modal visible={sidebarVisible} transparent animationType="slide">
        <TouchableOpacity 
          style={styles.sidebarOverlay} 
          onPress={() => setSidebarVisible(false)}>
          <View style={styles.sidebar}>
            <View style={styles.sidebarContent}>
              <ThemedText style={styles.sidebarTitle}>Menu</ThemedText>
              
              {/* FIXED: Icon and text spacing - moved closer together */}
              <TouchableOpacity style={styles.sidebarItem}>
                <IconSymbol name="heart.fill" size={20} color="#333" />
                <ThemedText style={styles.sidebarItemText}>Support Us</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem}>
                <IconSymbol name="envelope.fill" size={20} color="#333" />
                <ThemedText style={styles.sidebarItemText}>Contact Us</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sidebarItem}>
                <IconSymbol name="square.stack.fill" size={20} color="#333" />
                <ThemedText style={styles.sidebarItemText}>Overlay</ThemedText>
              </TouchableOpacity>
            </View>

            {/* FIXED: Log Out Button with red exit icon and right alignment */}
            <TouchableOpacity style={styles.logoutButton}>
              <View style={styles.logoutContent}>
                <ThemedText style={styles.logoutText}>Log Out</ThemedText>
                <IconSymbol name="rectangle.portrait.and.arrow.right" size={20} color="#dc3545" />
              </View>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Login/Signup Modal */}
      <Modal visible={showLogin} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.loginModal}>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowLogin(false)}>
              <ThemedText style={styles.closeButtonText}>✕</ThemedText>
            </TouchableOpacity>

            <View style={styles.toggleContainer}>
              <TouchableOpacity 
                style={[styles.toggle, isLogin && styles.activeToggle]}
                onPress={() => setIsLogin(true)}>
                <Text style={[styles.toggleText, isLogin && styles.activeToggleText]}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.toggle, !isLogin && styles.activeToggle]}
                onPress={() => setIsLogin(false)}>
                <Text style={[styles.toggleText, !isLogin && styles.activeToggleText]}>Sign Up</Text>
              </TouchableOpacity>
            </View>

            {isLogin ? (
              <>
                {/* FIXED: Login page title updated to match design */}
                <ThemedText style={styles.authTitle}>
                  Provide the information to log into your Arcio account.
                </ThemedText>
                
                <TextInput
                  style={styles.authInput}
                  placeholder="Email"
                  placeholderTextColor="#666"
                />
                
                <TextInput
                  style={styles.authInput}
                  placeholder="Password"
                  secureTextEntry
                  placeholderTextColor="#666"
                />
                
                <TouchableOpacity style={styles.authButton}>
                  <Text style={styles.authButtonText}>Log In</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <ThemedText style={styles.authTitle}>Create Your Arcio Account</ThemedText>
                
                <TextInput
                  style={styles.authInput}
                  placeholder="Email"
                  placeholderTextColor="#666"
                />
                
                <TextInput
                  style={styles.authInput}
                  placeholder="Password"
                  secureTextEntry
                  placeholderTextColor="#666"
                />
                
                <TextInput
                  style={styles.authInput}
                  placeholder="Confirm Password"
                  secureTextEntry
                  placeholderTextColor="#666"
                />
                
                <TouchableOpacity 
                  style={styles.authButton}
                  onPress={() => setShowEmailVerification(true)}>
                  <Text style={styles.authButtonText}>Sign Up</Text>
                </TouchableOpacity>

                {/* FIXED: "Log In" link with proper font weight and color */}
                <TouchableOpacity onPress={() => setIsLogin(true)}>
                  <Text style={styles.switchAuthLink}>Already have an account? Log In</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* FIXED: Email Verification with red continue button */}
      <Modal visible={showEmailVerification} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.emailVerificationModal}>
            <ThemedText style={styles.emailVerificationTitle}>Email Verification</ThemedText>
            <ThemedText style={styles.emailVerificationMessage}>
              Please check your email and click the verification link to continue.
            </ThemedText>
            {/* FIXED: Continue button changed from dark gray to red */}
            <TouchableOpacity 
              style={styles.emailVerificationButton} 
              onPress={() => setShowEmailVerification(false)}>
              <Text style={styles.emailVerificationButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  menuButton: {
    padding: 10,
  },
  menuButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  loginButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  
  // CHANGE: Host World button color changed from red to vibrant green
  hostWorldButton: {
    backgroundColor: '#28a745', // Vibrant green instead of red
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  hostWorldButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // CHANGE: Versions button color changed from red to dark gray/blue
  versionsButton: {
    backgroundColor: '#495057', // Dark gray/blue instead of red
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  versionsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  worldListContainer: {
    marginTop: 20,
  },
  worldListTitle: {
    marginBottom: 15,
  },
  worldScrollView: {
    maxHeight: 400,
  },
  worldItem: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  worldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  worldName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  joinButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  worldDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  // CHANGE: Version text color changed to lighter gray/blue
  worldVersion: {
    fontSize: 12,
    color: '#6c757d', // Lighter gray/blue instead of white
  },
  
  // CHANGE: Player count color changed to lighter gray/blue
  worldPlayers: {
    fontSize: 12,
    color: '#6c757d', // Lighter gray/blue instead of white
  },
  hostContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  
  // CHANGE: Added green online status dot
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#28a745', // Green dot for online status
  },
  hostName: {
    fontSize: 12,
    color: '#6c757d',
  },
  
  // Sidebar styles
  sidebarOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sidebar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#fff',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    justifyContent: 'space-between',
  },
  sidebarContent: {
    flex: 1,
    paddingTop: 50,
  },
  sidebarTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  
  // CHANGE: Fixed spacing between icons and text
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    gap: 10, // Reduced gap for closer spacing
  },
  sidebarItemText: {
    fontSize: 16,
    color: '#333',
  },
  logoutButton: {
    paddingBottom: 50,
  },
  
  // CHANGE: Logout content aligned to right with red styling
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end', // Right alignment
    gap: 8,
  },
  
  // CHANGE: Logout text is now red
  logoutText: {
    fontSize: 16,
    color: '#dc3545', // Red color
    fontWeight: '600',
  },
  
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginModal: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    maxWidth: 400,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 5,
  },
  closeButtonText: {
    fontSize: 18,
    color: '#666',
  },
  toggleContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 4,
  },
  toggle: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeToggle: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleText: {
    fontSize: 16,
    color: '#666',
  },
  activeToggleText: {
    color: '#000',
    fontWeight: '600',
  },
  authTitle: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 24,
  },
  authInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
    color: '#000',
  },
  authButton: {
    backgroundColor: '#dc3545', // Red color
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  authButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // CHANGE: Proper font weight and color for switch link
  switchAuthLink: {
    textAlign: 'center',
    color: '#007bff',
    fontSize: 16,
    fontWeight: '600', // Proper font weight
  },
  
  // Email verification modal styles
  emailVerificationModal: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    maxWidth: 350,
  },
  emailVerificationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  emailVerificationMessage: {
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
    color: '#666',
    lineHeight: 20,
  },
  
  // CHANGE: Continue button color changed from dark gray to red
  emailVerificationButton: {
    backgroundColor: '#dc3545', // Red instead of dark gray
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  emailVerificationButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
