import { useState } from "react";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { Geolocation } from "@capacitor/geolocation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Camera as CameraIcon, Clock, User } from "lucide-react";

const AttendanceCard = ({ onAttendanceRecord, lastRecord }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState(null);
  const { toast } = useToast();

  const getCurrentLocation = async () => {
    try {
      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
      });
      const coords = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };
      setLocation(coords);
      return coords;
    } catch (error) {
      console.error('Error getting location:', error);
      toast({
        title: "Location Error",
        description: "Could not get your current location. Please check permissions.",
        variant: "destructive",
      });
      return null;
    }
  };

  const takePhoto = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      });
      return image.dataUrl;
    } catch (error) {
      console.error('Error taking photo:', error);
      toast({
        title: "Camera Error",
        description: "Could not access camera. Please check permissions.",
        variant: "destructive",
      });
      return null;
    }
  };

  const handleAttendance = async (type) => {
    setIsLoading(true);
    
    try {
      // Get location first
      const currentLocation = await getCurrentLocation();
      
      // Take photo
      const photo = await takePhoto();
      
      if (!photo) {
        setIsLoading(false);
        return;
      }

      const record = {
        id: `${Date.now()}-${type}`,
        type,
        timestamp: new Date(),
        photo,
        location: currentLocation || undefined,
      };

      onAttendanceRecord(record);
      
      toast({
        title: `Successfully ${type === 'check-in' ? 'Checked In' : 'Checked Out'}`,
        description: `Recorded at ${new Date().toLocaleTimeString()}`,
      });
    } catch (error) {
      console.error('Attendance error:', error);
      toast({
        title: "Attendance Error",
        description: "Could not record attendance. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getNextAction = () => {
    if (!lastRecord) return 'check-in';
    return lastRecord.type === 'check-in' ? 'check-out' : 'check-in';
  };

  const nextAction = getNextAction();

  return (
    <Card className="p-6 bg-gradient-card shadow-medium border-0">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mx-auto shadow-soft">
            <User className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold">Employee Attendance</h2>
          <p className="text-muted-foreground">Take a photo and record your location</p>
        </div>

        {location && (
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-muted/50 px-4 py-2 rounded-full">
            <MapPin className="w-4 h-4" />
            <span>Location detected</span>
          </div>
        )}

        {lastRecord && (
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-center gap-2 text-sm">
              <Clock className="w-4 h-4" />
              <span>
                Last {lastRecord.type}: {lastRecord.timestamp.toLocaleTimeString()}
              </span>
            </div>
          </div>
        )}

        <Button
          onClick={() => handleAttendance(nextAction)}
          disabled={isLoading}
          size="lg"
          className={`w-full h-14 text-lg font-semibold shadow-medium transition-all duration-300 ${
            nextAction === 'check-in'
              ? 'bg-gradient-success hover:shadow-strong'
              : 'bg-gradient-primary hover:shadow-strong'
          }`}
        >
          <CameraIcon className="w-5 h-5 mr-2" />
          {isLoading
            ? 'Processing...'
            : nextAction === 'check-in'
            ? 'Check In'
            : 'Check Out'
          }
        </Button>

        {!location && (
          <Button
            onClick={getCurrentLocation}
            variant="outline"
            size="sm"
            className="w-full"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Get Current Location
          </Button>
        )}
      </div>
    </Card>
  );
};

export default AttendanceCard;