import { 
    Grid, 
    Paper, 
    Typography, 
    Box, 
    TextField, 
    Select, 
    MenuItem, 
    FormControl, 
    InputLabel, 
    ToggleButtonGroup, 
    ToggleButton, 
    InputAdornment, 
    IconButton, 
    ImageList, 
    ImageListItem, 
    Tooltip 
} from '@mui/material';
import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
import DeleteIcon from '@mui/icons-material/Delete';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useRef, useState, useEffect } from 'react';
import { HierarchyLevel } from '../types/hierarchy';
import BuildIcon from '@mui/icons-material/Build';
import BusinessIcon from '@mui/icons-material/Business';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import SchoolIcon from '@mui/icons-material/School';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';
import HotelIcon from '@mui/icons-material/Hotel';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import RoomServiceIcon from '@mui/icons-material/RoomService';
import AddIcon from '@mui/icons-material/Add';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import ConstructionIcon from '@mui/icons-material/Construction';
import FactoryIcon from '@mui/icons-material/Factory';
import HandymanIcon from '@mui/icons-material/Handyman';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import FormatPaintIcon from '@mui/icons-material/FormatPaint';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';

interface AssetImage {
    id: string;
    url: string;
}

const getIcon = (id: string) => {
    const iconStyle = { fontSize: '3rem', color: 'rgba(255, 255, 255, 0.9)' };
    switch (id) {
        case 'industrial':
            return <BuildIcon />;
        case 'hospitality':
            return <BusinessIcon />;
        case 'technology':
            return <PhoneIphoneIcon />;
        case 'healthcare':
            return <LocalHospitalIcon />;
        case 'education':
            return <SchoolIcon />;
        case 'retail':
            return <ShoppingCartIcon />;
        case 'raw_material':
            return <WarehouseIcon sx={iconStyle} />;
        case 'logistics':
            return <LocalShippingIcon sx={iconStyle} />;
        case 'fabrication':
            return <PrecisionManufacturingIcon sx={iconStyle} />;
        case 'tool_maintenance':
            return <ConstructionIcon sx={iconStyle} />;
        case 'assembly':
            return <FactoryIcon sx={iconStyle} />;
        case 'quality_control':
            return <HandymanIcon sx={iconStyle} />;
        case 'raw_material_yard':
            return <WarehouseIcon sx={iconStyle} />;
        case 'cutting_shaping':
            return <ContentCutIcon sx={iconStyle} />;
        case 'welding_assembly':
            return <PrecisionManufacturingIcon sx={iconStyle} />;
        case 'surface_treatment':
            return <FormatPaintIcon sx={iconStyle} />;
        case 'inspection_quality':
            return <FactoryIcon sx={iconStyle} />;
        case 'loading_dock':
            return <LocalShippingIcon sx={iconStyle} />;
        case 'office_admin':
            return <BusinessCenterIcon sx={iconStyle} />;
        case 'break_room':
            return <LocalCafeIcon sx={iconStyle} />;
        case 'safety_compliance':
            return <HealthAndSafetyIcon sx={iconStyle} />;
        default:
            return <BusinessIcon />;
    }
};

const getBusinessTypeIcon = (name: string) => {
    const iconStyle = { fontSize: '3rem', color: 'rgba(255, 255, 255, 0.9)' };
    switch (name) {
        case 'Hotel':
            return <HotelIcon sx={iconStyle} />;
        case 'Restaurant':
            return <RestaurantIcon sx={iconStyle} />;
        case 'Café':
            return <LocalCafeIcon sx={iconStyle} />;
        case 'Bar':
            return <LocalBarIcon sx={iconStyle} />;
        case 'Resort':
            return <BeachAccessIcon sx={iconStyle} />;
        case 'Catering Service':
            return <RoomServiceIcon sx={iconStyle} />;
        default:
            return <BusinessIcon sx={iconStyle} />;
    }
};

interface TileGridProps {
    items: Array<{ 
        id: string; 
        name: string; 
        description?: string; 
        quantity?: number;
        condition?: 'Poor' | 'Good' | 'Excellent';
        goingConcernValue?: number;
        fireSaleValue?: number;
        estimatedGoingConcernValue?: number;
        estimatedFireSaleValue?: number;
        images?: AssetImage[];
        manufacturer?: string;
        model?: string;
        serialNumber?: string;
        year?: string;
        colour?: string;
        location?: string;
        longitude?: string;
        latitude?: string;
        timestamp?: string;
        areaId?: string;
    }>;
    onSelect: (id: string) => void;
    level: HierarchyLevel;
    onDescriptionChange?: (id: string, description: string) => void;
    onQuantityChange?: (id: string, quantity: number) => void;
    onConditionChange?: (id: string, condition: 'Poor' | 'Good' | 'Excellent') => void;
    onGoingConcernValueChange?: (id: string, value: number) => void;
    onFireSaleValueChange?: (id: string, value: number) => void;
    onEstimatedGoingConcernValueChange?: (id: string, value: number) => void;
    onEstimatedFireSaleValueChange?: (id: string, value: number) => void;
    onImageAdd?: (id: string, file: File) => void;
    onImageDelete?: (assetId: string, imageId: string) => void;
    onManufacturerChange?: (id: string, manufacturer: string) => void;
    onModelChange?: (id: string, model: string) => void;
    onSerialNumberChange?: (id: string, serialNumber: string) => void;
    onYearChange?: (id: string, year: string) => void;
    onColourChange?: (id: string, colour: string) => void;
    onLocationChange?: (id: string, location: string) => void;
    onLongitudeChange?: (id: string, longitude: string) => void;
    onLatitudeChange?: (id: string, latitude: string) => void;
    onTimestampChange?: (id: string, timestamp: string) => void;
    onAddNewTile?: () => void;
}

const textFieldStyle = {
    '& .MuiInputBase-root': {
        color: '#fff',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    '& .MuiOutlinedInput-root': {
        '& fieldset': {
            borderColor: 'rgba(255, 255, 255, 0.2)',
        },
        '&:hover fieldset': {
            borderColor: '#B6991E',
        },
        '&.Mui-focused fieldset': {
            borderColor: '#B6991E',
        },
    },
    '& .MuiInputLabel-root': {
        color: 'rgba(255, 255, 255, 0.7)',
        '&.Mui-focused': {
            color: '#B6991E',
        },
    },
    '& .MuiInputBase-input::placeholder': {
        color: 'rgba(255, 255, 255, 0.3)',
    },
    '& .MuiInputAdornment-root': {
        color: 'rgba(255, 255, 255, 0.7)',
    },
};

export const TileGrid = ({ 
    items, 
    onSelect, 
    level,
    onDescriptionChange,
    onQuantityChange,
    onConditionChange,
    onGoingConcernValueChange,
    onFireSaleValueChange,
    onEstimatedGoingConcernValueChange,
    onEstimatedFireSaleValueChange,
    onImageAdd,
    onImageDelete,
    onManufacturerChange,
    onModelChange,
    onSerialNumberChange,
    onYearChange,
    onColourChange,
    onLocationChange,
    onLongitudeChange,
    onLatitudeChange,
    onTimestampChange,
    onAddNewTile
}: TileGridProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeAssetId, setActiveAssetId] = useState<string | null>(null);
    const [containerWidth, setContainerWidth] = useState<number | null>(null);
    const [containerHeight, setContainerHeight] = useState<number | null>(null);

    // Log when component renders with different levels
    useEffect(() => {
        console.log('TileGrid rendered with level:', level, 'and items count:', items.length);
    }, [level, items]);

    useEffect(() => {
        if (containerRef.current) {
            const { width, height } = containerRef.current.getBoundingClientRect();
            setContainerWidth(width);
            setContainerHeight(height);
            
            console.log('TileGrid Container Dimensions:', {
                level,
                width,
                height,
                windowWidth: window.innerWidth,
                itemCount: items.length
            });
        }
    }, [items, level]);

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>, assetId: string) => {
        const file = event.target.files?.[0];
        if (file && onImageAdd) {
            onImageAdd(assetId, file);
        }
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleCameraCapture = async (assetId: string) => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            const video = document.createElement('video');
            video.srcObject = stream;
            await video.play();

            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            context?.drawImage(video, 0, 0);

            canvas.toBlob((blob) => {
                if (blob && onImageAdd) {
                    const file = new File([blob], `camera-${Date.now()}.jpg`, { type: 'image/jpeg' });
                    onImageAdd(assetId, file);
                }
            }, 'image/jpeg');

            stream.getTracks().forEach(track => track.stop());
        } catch (error) {
            console.error('Error accessing camera:', error);
        }
    };

    return (
        <Grid 
            container 
            spacing={4}
            ref={containerRef}
            sx={{ 
                width: '100%',
                margin: 0,
                display: 'flex',
                justifyContent: level === 'asset' ? 'flex-start' : 'center',
                alignItems: 'stretch',
                px: { xs: 2, sm: 3 },
                maxWidth: '100%',
                pb: 3.2 // Reduced by 20% from 4
            }}
        >
            {items.map((item) => (
                <Grid 
                    item 
                    xs={12}
                    sm={level === 'asset' ? 12 : 6}
                    md={level === 'asset' ? 12 : 4}
                    lg={level === 'asset' ? 12 : 3}
                    key={item.id}
                >
                    <Paper
                        onClick={() => level === 'asset' ? undefined : onSelect(item.id)}
                        sx={{
                            height: '100%',
                            width: '100%',
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '16px',
                            cursor: level === 'asset' ? 'default' : 'pointer',
                            transition: 'all 0.3s ease-in-out',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            '&:hover': level === 'asset' ? undefined : {
                                '& svg': {
                                    color: '#B6991E'
                                },
                                '& .MuiTypography-root': {
                                    color: '#B6991E'
                                }
                            }
                        }}
                    >
                        <Box
                            sx={{
                                pt: { xs: 2.4, sm: 2.4 },
                                pb: { xs: 2.4, sm: 2.4 },
                                px: { xs: 2.4, sm: 3.2 },
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: level === 'asset' ? 'flex-start' : 'center',
                                alignItems: level === 'asset' ? 'flex-start' : 'center',
                                textAlign: level === 'asset' ? 'left' : 'center',
                                minHeight: { xs: '240px', sm: '280px' }
                            }}
                        >
                            {level === 'asset' ? (
                                <Box 
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        mb: 2.4,
                                        mt: 0.8,
                                        width: '100%'
                                    }}
                                >
                                    <Box 
                                        className="icon"
                                        sx={{ 
                                            width: '80px',
                                            height: '80px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                            borderRadius: '50%',
                                            mr: 3,
                                            '& svg': {
                                                fontSize: '40px',
                                                color: '#fff',
                                                transition: 'color 0.3s ease-in-out'
                                            }
                                        }}
                                    >
                                        {getIcon(item.id)}
                                    </Box>
                                    <Typography
                                        className="title"
                                        variant="h4"
                                        component="h3"
                                        sx={{
                                            color: '#fff',
                                            fontSize: { xs: '1.75rem', sm: '2rem' },
                                            fontWeight: 500,
                                            lineHeight: 1.3,
                                            transition: 'color 0.3s ease-in-out'
                                        }}
                                    >
                                        {item.name}
                                    </Typography>
                                </Box>
                            ) : (
                                <>
                                    <Box 
                                        className="icon"
                                        sx={{ 
                                            mb: 4,
                                            width: '80px',
                                            height: '80px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                            borderRadius: '50%',
                                            '& svg': {
                                                fontSize: '40px',
                                                color: '#fff',
                                                transition: 'color 0.3s ease-in-out'
                                            }
                                        }}
                                    >
                                        {level === 'businessType' && getBusinessTypeIcon(item.name)}
                                        {level !== 'businessType' && getIcon(item.id)}
                                    </Box>
                                    <Typography
                                        className="title"
                                        variant="h4"
                                        component="h3"
                                        sx={{
                                            color: '#fff',
                                            fontSize: { xs: '1.75rem', sm: '2rem' },
                                            fontWeight: 500,
                                            lineHeight: 1.3,
                                            mb: 2,
                                            transition: 'color 0.3s ease-in-out'
                                        }}
                                    >
                                        {item.name}
                                    </Typography>
                                </>
                            )}
                            {level === 'asset' && (
                                <Box sx={{ 
                                    width: '100%',
                                    mt: 0,
                                    pb: 1
                                }}>
                                    {(item.name.toLowerCase() === 'reception desk' || 
                                      item.name.toLowerCase() === 'desktop computer' ||
                                      item.name.toLowerCase() === 'landline telephone' ||
                                      item.name.toLowerCase() === 'lobby seating (sofas & chairs)' ||
                                      item.name.toLowerCase() === 'key card machine' ||
                                      item.name.toLowerCase() === 'printer & scanner' ||
                                      item.name.toLowerCase() === 'security camera system' ||
                                      item.name.toLowerCase() === 'pos terminal' ||
                                      item.name.toLowerCase() === 'decorative artwork' ||
                                      item.name.toLowerCase() === 'brochure stand' ||
                                      // Guest room assets
                                      item.name.toLowerCase() === 'king size bed & mattress' ||
                                      item.name.toLowerCase() === 'bedside tables (pair)' ||
                                      item.name.toLowerCase() === 'built-in wardrobe' ||
                                      item.name.toLowerCase() === '55" smart tv' ||
                                      item.name.toLowerCase() === 'mini refrigerator' ||
                                      item.name.toLowerCase() === 'writing desk with chair' ||
                                      item.name.toLowerCase() === 'folding luggage rack' ||
                                      item.name.toLowerCase() === 'electronic safe' ||
                                      item.name.toLowerCase() === 'blackout curtains' ||
                                      item.name.toLowerCase() === 'decorative mirror and artwork set' ||
                                      // Kitchen assets
                                      item.name.toLowerCase() === 'commercial gas range with oven' ||
                                      item.name.toLowerCase() === 'commercial refrigerator/freezer combo' ||
                                      item.name.toLowerCase() === 'commercial dishwasher' ||
                                      item.name.toLowerCase() === 'stainless steel prep tables' ||
                                      item.name.toLowerCase() === 'professional cooking utensil set' ||
                                      item.name.toLowerCase() === 'commercial storage system' ||
                                      item.name.toLowerCase() === 'commercial food processor' ||
                                      item.name.toLowerCase() === 'commercial microwave oven' ||
                                      item.name.toLowerCase() === 'kitchen fire suppression system' ||
                                      item.name.toLowerCase() === 'professional serving set') && (
                                        <Grid container spacing={2}>
                                            {/* Left Column - Asset Information */}
                                            <Grid item xs={12} md={6}>
                                                <Box sx={{ 
                                                    mb: 2,
                                                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                                    borderRadius: 1,
                                                    p: 2
                                                }}>
                                                    <Typography 
                                                        variant="body2" 
                                                        sx={{ 
                                                            color: 'rgba(255, 255, 255, 0.7)',
                                                            mb: 2,
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: 1
                                                        }}
                                                    >
                                                        <BuildIcon sx={{ fontSize: 18 }} />
                                                        Asset Information
                                                    </Typography>

                                                    {/* Quantity */}
                                                    <FormControl fullWidth sx={{ mb: 2 }}>
                                                        <InputLabel 
                                                            id={`quantity-label-${item.id}`}
                                                            sx={{ 
                                                                color: 'rgba(255, 255, 255, 0.7)',
                                                                '&.Mui-focused': {
                                                                    color: '#B6991E'
                                                                }
                                                            }}
                                                        >
                                                            Quantity
                                                        </InputLabel>
                                                        <Select
                                                            labelId={`quantity-label-${item.id}`}
                                                            value={item.quantity || 1}
                                                            label="Quantity"
                                                            onChange={(e) => onQuantityChange?.(item.id, Number(e.target.value))}
                                                            onClick={(e) => e.stopPropagation()}
                                                            sx={{
                                                                color: '#fff',
                                                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                                                '& .MuiOutlinedInput-notchedOutline': {
                                                                    borderColor: 'rgba(255, 255, 255, 0.2)',
                                                                },
                                                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                                                    borderColor: '#B6991E',
                                                                },
                                                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                                    borderColor: '#B6991E',
                                                                },
                                                                '& .MuiSvgIcon-root': {
                                                                    color: 'rgba(255, 255, 255, 0.7)',
                                                                }
                                                            }}
                                                        >
                                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                                                <MenuItem key={num} value={num}>{num}</MenuItem>
                                                            ))}
                                                        </Select>
                                                    </FormControl>

                                                    {/* Valuations */}
                                                    {(item.name.toLowerCase() === 'reception desk' || 
                                                     item.name.toLowerCase() === 'desktop computer' ||
                                                     item.name.toLowerCase() === 'landline telephone' ||
                                                     item.name.toLowerCase() === 'lobby seating (sofas & chairs)') && (
                                                        <Grid container spacing={2} sx={{ mb: 2 }}>
                                                            <Grid item xs={6}>
                                                                <TextField
                                                                    fullWidth
                                                                    label="Estimated Going Concern"
                                                                    type="number"
                                                                    value={item.estimatedGoingConcernValue || ''}
                                                                    onChange={(e) => onEstimatedGoingConcernValueChange?.(item.id, Number(e.target.value))}
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    InputProps={{
                                                                        startAdornment: <InputAdornment position="start">£</InputAdornment>,
                                                                    }}
                                                                    sx={textFieldStyle}
                                                                />
                                                            </Grid>
                                                            <Grid item xs={6}>
                                                                <TextField
                                                                    fullWidth
                                                                    label="Estimated Fire Sale"
                                                                    type="number"
                                                                    value={item.estimatedFireSaleValue || ''}
                                                                    onChange={(e) => onEstimatedFireSaleValueChange?.(item.id, Number(e.target.value))}
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    InputProps={{
                                                                        startAdornment: <InputAdornment position="start">£</InputAdornment>,
                                                                    }}
                                                                    sx={textFieldStyle}
                                                                />
                                                            </Grid>
                                                        </Grid>
                                                    )}
                                                    <Grid container spacing={2} sx={{ mb: 2 }}>
                                                        <Grid item xs={6}>
                                                            <TextField
                                                                fullWidth
                                                                label="Going Concern"
                                                                type="number"
                                                                value={item.goingConcernValue || ''}
                                                                onChange={(e) => onGoingConcernValueChange?.(item.id, Number(e.target.value))}
                                                                onClick={(e) => e.stopPropagation()}
                                                                InputProps={{
                                                                    startAdornment: <InputAdornment position="start">£</InputAdornment>,
                                                                }}
                                                                sx={textFieldStyle}
                                                            />
                                                        </Grid>
                                                        <Grid item xs={6}>
                                                            <TextField
                                                                fullWidth
                                                                label="Fire Sale"
                                                                type="number"
                                                                value={item.fireSaleValue || ''}
                                                                onChange={(e) => onFireSaleValueChange?.(item.id, Number(e.target.value))}
                                                                onClick={(e) => e.stopPropagation()}
                                                                InputProps={{
                                                                    startAdornment: <InputAdornment position="start">£</InputAdornment>,
                                                                }}
                                                                sx={textFieldStyle}
                                                            />
                                                        </Grid>
                                                    </Grid>

                                                    {/* Technical Details */}
                                                    <TextField
                                                        fullWidth
                                                        label="Manufacturer"
                                                        placeholder="Enter manufacturer name"
                                                        value={item.manufacturer || ''}
                                                        onChange={(e) => onManufacturerChange?.(item.id, e.target.value)}
                                                        onClick={(e) => e.stopPropagation()}
                                                        sx={{ ...textFieldStyle, mb: 2 }}
                                                    />
                                                    <Grid container spacing={2} sx={{ mb: 2 }}>
                                                        <Grid item xs={6}>
                                                            <TextField
                                                                fullWidth
                                                                label="Model"
                                                                placeholder="Enter model number"
                                                                value={item.model || ''}
                                                                onChange={(e) => onModelChange?.(item.id, e.target.value)}
                                                                onClick={(e) => e.stopPropagation()}
                                                                sx={textFieldStyle}
                                                            />
                                                        </Grid>
                                                        <Grid item xs={6}>
                                                            <TextField
                                                                fullWidth
                                                                label="Serial Number"
                                                                placeholder="Enter serial number"
                                                                value={item.serialNumber || ''}
                                                                onChange={(e) => onSerialNumberChange?.(item.id, e.target.value)}
                                                                onClick={(e) => e.stopPropagation()}
                                                                sx={textFieldStyle}
                                                            />
                                                        </Grid>
                                                    </Grid>

                                                    {/* Year and Colour */}
                                                    <Grid container spacing={2} sx={{ mb: 2 }}>
                                                        <Grid item xs={6}>
                                                            <TextField
                                                                fullWidth
                                                                label="Year"
                                                                placeholder="Enter year"
                                                                value={item.year || ''}
                                                                onChange={(e) => onYearChange?.(item.id, e.target.value)}
                                                                onClick={(e) => e.stopPropagation()}
                                                                sx={textFieldStyle}
                                                            />
                                                        </Grid>
                                                        <Grid item xs={6}>
                                                            <TextField
                                                                fullWidth
                                                                label="Colour"
                                                                placeholder="Enter colour"
                                                                value={item.colour || ''}
                                                                onChange={(e) => onColourChange?.(item.id, e.target.value)}
                                                                onClick={(e) => e.stopPropagation()}
                                                                sx={textFieldStyle}
                                                            />
                                                        </Grid>
                                                    </Grid>

                                                    {/* Description */}
                                                    <TextField
                                                        fullWidth
                                                        multiline
                                                        rows={4}
                                                        label="Description"
                                                        placeholder="Enter description"
                                                        value={item.description || ''}
                                                        onChange={(e) => onDescriptionChange?.(item.id, e.target.value)}
                                                        onClick={(e) => e.stopPropagation()}
                                                        sx={{ ...textFieldStyle, mb: 2 }}
                                                    />

                                                    {/* Condition */}
                                                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 1 }}>
                                                        Condition
                                                    </Typography>
                                                    <ToggleButtonGroup
                                                        value={item.condition || 'Good'}
                                                        exclusive
                                                        onChange={(e, value) => value && onConditionChange?.(item.id, value)}
                                                        onClick={(e) => e.stopPropagation()}
                                                        sx={{
                                                            width: '100%',
                                                            display: 'flex',
                                                            '& .MuiToggleButton-root': {
                                                                flex: 1,
                                                                color: 'rgba(255, 255, 255, 0.7)',
                                                                borderColor: 'rgba(255, 255, 255, 0.2)',
                                                                textTransform: 'none',
                                                                padding: '6px 8px',
                                                                '&:hover': {
                                                                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                                                },
                                                                '&.Mui-selected': {
                                                                    backgroundColor: 'rgba(182, 153, 30, 0.3)',
                                                                    color: '#fff',
                                                                    '&:hover': {
                                                                        backgroundColor: 'rgba(182, 153, 30, 0.4)',
                                                                    },
                                                                },
                                                            },
                                                        }}
                                                    >
                                                        <ToggleButton 
                                                            value="Poor"
                                                            sx={{
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                gap: 0.5,
                                                                minHeight: '60px',
                                                                '& .MuiSvgIcon-root': {
                                                                    fontSize: '1.5rem'
                                                                }
                                                            }}
                                                        >
                                                            <SentimentVeryDissatisfiedIcon />
                                                            Poor
                                                        </ToggleButton>
                                                        <ToggleButton 
                                                            value="Good"
                                                            sx={{
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                gap: 0.5,
                                                                minHeight: '60px',
                                                                '& .MuiSvgIcon-root': {
                                                                    fontSize: '1.5rem'
                                                                }
                                                            }}
                                                        >
                                                            <SentimentSatisfiedIcon />
                                                            Good
                                                        </ToggleButton>
                                                        <ToggleButton 
                                                            value="Excellent"
                                                            sx={{
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                gap: 0.5,
                                                                minHeight: '60px',
                                                                '& .MuiSvgIcon-root': {
                                                                    fontSize: '1.5rem'
                                                                }
                                                            }}
                                                        >
                                                            <SentimentVerySatisfiedIcon />
                                                            Excellent
                                                        </ToggleButton>
                                                    </ToggleButtonGroup>
                                                </Box>
                                            </Grid>

                                            {/* Right Column - Images */}
                                            <Grid item xs={12} md={6}>
                                                <Box sx={{ 
                                                    mb: 2,
                                                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                                    borderRadius: 1,
                                                    p: 2
                                                }}>
                                                    <Typography 
                                                        variant="body2" 
                                                        sx={{ 
                                                            color: 'rgba(255, 255, 255, 0.7)',
                                                            mb: 2,
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: 1
                                                        }}
                                                    >
                                                        <PhotoLibraryIcon sx={{ fontSize: 18 }} />
                                                        Images
                                                    </Typography>
                                                            
                                                    {/* Image Grid */}
                                                    <Grid container spacing={1} sx={{ mb: 2, width: '80%', mx: 'auto' }}>
                                                        {[...Array(6)].map((_, index) => (
                                                            <Grid item xs={4} key={index}>
                                                                <Box
                                                                    sx={{
                                                                        width: '100%',
                                                                        paddingTop: '80%', // Reduced by 20% from 100%
                                                                        position: 'relative',
                                                                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                                                        borderRadius: 1,
                                                                        border: '1px dashed rgba(255, 255, 255, 0.2)',
                                                                        overflow: 'hidden'
                                                                    }}
                                                                >
                                                                    {item.images?.[index] ? (
                                                                        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
                                                                            <img
                                                                                src={item.images[index].url}
                                                                                alt={`Asset ${item.name} - Image ${index + 1}`}
                                                                                style={{
                                                                                    width: '100%',
                                                                                    height: '100%',
                                                                                    objectFit: 'cover'
                                                                                }}
                                                                            />
                                                                            <IconButton
                                                                                size="small"
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    onImageDelete?.(item.id, item.images[index].id);
                                                                                }}
                                                                                sx={{
                                                                                    position: 'absolute',
                                                                                    top: 4,
                                                                                    right: 4,
                                                                                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                                                                    '&:hover': {
                                                                                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                                                                                    }
                                                                                }}
                                                                            >
                                                                                <DeleteIcon sx={{ color: '#fff', fontSize: 16 }} />
                                                                            </IconButton>
                                                                        </Box>
                                                                    ) : (
                                                                        <Box
                                                                            sx={{
                                                                                position: 'absolute',
                                                                                top: 0,
                                                                                left: 0,
                                                                                right: 0,
                                                                                bottom: 0,
                                                                                display: 'flex',
                                                                                flexDirection: 'column',
                                                                                alignItems: 'center',
                                                                                justifyContent: 'center',
                                                                                gap: 0.5,
                                                                                cursor: 'pointer',
                                                                                color: 'rgba(255, 255, 255, 0.3)',
                                                                                transition: 'all 0.2s',
                                                                                '&:hover': {
                                                                                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                                                                    borderColor: '#B6991E',
                                                                                    color: '#B6991E'
                                                                                }
                                                                            }}
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                setActiveAssetId(item.id);
                                                                                fileInputRef.current?.click();
                                                                            }}
                                                                        >
                                                                            <AddAPhotoIcon sx={{ fontSize: 24 }} />
                                                                            <Typography variant="caption">
                                                                                Add Photo
                                                                            </Typography>
                                                                        </Box>
                                                                    )}
                                                                </Box>
                                                            </Grid>
                                                        ))}
                                                    </Grid>

                                                    {/* Location fields for reception desk */}
                                                    {item.name.toLowerCase() === 'reception desk' && (
                                                        <Box sx={{ mt: 2 }}>
                                                            <Typography 
                                                                variant="body2" 
                                                                sx={{ 
                                                                    color: 'rgba(255, 255, 255, 0.7)',
                                                                    mb: 1,
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    gap: 1
                                                                }}
                                                            >
                                                                <LocationOnIcon sx={{ fontSize: 18 }} />
                                                                Location Data
                                                            </Typography>
                                                            <Grid container spacing={2} sx={{ mb: 1 }}>
                                                                <Grid item xs={6}>
                                                                    <TextField
                                                                        fullWidth
                                                                        label="Longitude"
                                                                        value={item.longitude || ''}
                                                                        onClick={(e) => e.stopPropagation()}
                                                                        sx={textFieldStyle}
                                                                        InputProps={{
                                                                            readOnly: true,
                                                                        }}
                                                                    />
                                                                </Grid>
                                                                <Grid item xs={6}>
                                                                    <TextField
                                                                        fullWidth
                                                                        label="Latitude"
                                                                        value={item.latitude || ''}
                                                                        onClick={(e) => e.stopPropagation()}
                                                                        sx={textFieldStyle}
                                                                        InputProps={{
                                                                            readOnly: true,
                                                                        }}
                                                                    />
                                                                </Grid>
                                                            </Grid>
                                                            <TextField
                                                                fullWidth
                                                                label="Time Stamp"
                                                                value={item.timestamp || ''}
                                                                onClick={(e) => e.stopPropagation()}
                                                                sx={textFieldStyle}
                                                                InputProps={{
                                                                    readOnly: true,
                                                                }}
                                                            />
                                                        </Box>
                                                    )}
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    )}
                                </Box>
                            )}
                            {level !== 'asset' && (
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        fontSize: { xs: '1.1rem', sm: '1.2rem' }
                                    }}
                                >
                                    Click to view {level === 'industry' ? 'types' : 
                                                 level === 'businessType' ? 'areas' :
                                                 level === 'area' ? 'categories' : 'assets'}
                                </Typography>
                            )}
                        </Box>
                    </Paper>
                </Grid>
            ))}
            {level !== 'asset' && (
                <Grid item xs={12} sm={6} md={4}>
                    <Paper
                        onClick={() => onAddNewTile?.()}
                        sx={{
                            height: '100%',
                            minHeight: level === 'asset' ? 'auto' : '200px',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 1,
                            p: 3,
                            transition: 'all 0.2s',
                            border: '2px dashed rgba(255, 255, 255, 0.2)',
                            '&:hover': {
                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                borderColor: '#B6991E',
                                '& .add-icon': {
                                    color: '#B6991E'
                                },
                                '& .add-text': {
                                    color: '#B6991E'
                                }
                            }
                        }}
                    >
                        <AddIcon 
                            className="add-icon"
                            sx={{ 
                                fontSize: '3rem',
                                color: 'rgba(255, 255, 255, 0.5)',
                                transition: 'all 0.2s'
                            }} 
                        />
                        <Typography 
                            className="add-text"
                            sx={{ 
                                color: 'rgba(255, 255, 255, 0.5)',
                                fontSize: '1.1rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            Add {level === 'industry' ? 'Industry' :
                                 level === 'businessType' ? 'Business Type' :
                                 level === 'area' ? 'Area' :
                                 level === 'assetCategory' ? 'Asset' :
                                 'Asset'}
                        </Typography>
                    </Paper>
                </Grid>
            )}
            {/* Hidden file input for image upload */}
            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept="image/jpeg,image/png,image/gif,image/webp,image/heic,image/heif"
                onChange={(e) => {
                    if (activeAssetId) {
                        handleFileSelect(e, activeAssetId);
                    }
                }}
            />
        </Grid>
    );
};
