import { 
    AppBar, 
    Box, 
    Container, 
    Typography, 
    Button, 
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
    useTheme,
    useMediaQuery,
    Breadcrumbs,
    Link,
    Toolbar,
    Avatar
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import HomeIcon from '@mui/icons-material/Home';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useState, useRef, useEffect } from 'react';
import { TileGrid } from './TileGrid';
import { industries } from '../data/sampleData';
import { Industry, BusinessType, BusinessArea, AssetCategory, Asset, HierarchyLevel, AssetImage } from '../types/hierarchy';
import TSALogo from '../assets/tsa-logo.png';

interface BreadcrumbItem {
    id: string;
    name: string;
    level: HierarchyLevel;
}

export const HierarchyNavigator = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    
    const [selectedIndustry, setSelectedIndustry] = useState<Industry | null>(null);
    const [selectedType, setSelectedType] = useState<BusinessType | null>(null);
    const [selectedArea, setSelectedArea] = useState<BusinessArea | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<AssetCategory | null>(null);
    const [currentLevel, setCurrentLevel] = useState<HierarchyLevel>('industry');
    const [selectedPath, setSelectedPath] = useState<BreadcrumbItem[]>([]);
    const [assetDescriptions, setAssetDescriptions] = useState<Record<string, string>>({});
    const [assetQuantities, setAssetQuantities] = useState<Record<string, number>>({});
    const [assetConditions, setAssetConditions] = useState<Record<string, 'Poor' | 'Good' | 'Excellent'>>({});
    const [assetGoingConcernValues, setAssetGoingConcernValues] = useState<Record<string, number>>({});
    const [assetFireSaleValues, setAssetFireSaleValues] = useState<Record<string, number>>({});
    const [assetEstimatedGoingConcernValues, setAssetEstimatedGoingConcernValues] = useState<Record<string, number>>({});
    const [assetEstimatedFireSaleValues, setAssetEstimatedFireSaleValues] = useState<Record<string, number>>({});
    const [assetImages, setAssetImages] = useState<Record<string, AssetImage[]>>({});
    const [assetManufacturers, setAssetManufacturers] = useState<Record<string, string>>({});
    const [assetModels, setAssetModels] = useState<Record<string, string>>({});
    const [assetSerialNumbers, setAssetSerialNumbers] = useState<Record<string, string>>({});
    const [assetYears, setAssetYears] = useState<Record<string, string>>({});
    const [assetColours, setAssetColours] = useState<Record<string, string>>({});
    const [assetLocations, setAssetLocations] = useState<Record<string, string>>({});
    const [assetLongitudes, setAssetLongitudes] = useState<Record<string, string>>({});
    const [assetLatitudes, setAssetLatitudes] = useState<Record<string, string>>({});
    const [assetTimestamps, setAssetTimestamps] = useState<Record<string, string>>({});

    const handleIndustrySelect = (id: string) => {
        const industry = industries.find(i => i.id === id);
        if (industry) {
            setSelectedIndustry(industry);
            setSelectedType(null);
            setSelectedArea(null);
            setSelectedCategory(null);
            setCurrentLevel('businessType');
            const newBreadcrumb: BreadcrumbItem = {
                id,
                name: industry.name,
                level: 'industry'
            };
            setSelectedPath([newBreadcrumb]);
        }
    };

    const handleTypeSelect = (id: string) => {
        const type = selectedIndustry?.types.find(t => t.id === id);
        if (type) {
            setSelectedType(type);
            setSelectedArea(null);
            setSelectedCategory(null);
            setCurrentLevel('area');
            const newBreadcrumb: BreadcrumbItem = {
                id,
                name: type.name,
                level: 'businessType'
            };
            setSelectedPath([...selectedPath, newBreadcrumb]);
        }
    };

    const handleAreaSelect = (id: string) => {
        const area = selectedType?.areas.find(a => a.id === id);
        if (area) {
            setSelectedArea(area);
            setSelectedCategory(null);
            setCurrentLevel('assetCategory');
            const newBreadcrumb: BreadcrumbItem = {
                id,
                name: area.name,
                level: 'area'
            };
            setSelectedPath([...selectedPath, newBreadcrumb]);
        }
    };

    const handleCategorySelect = (id: string) => {
        const category = selectedArea?.assetCategories.find(c => c.id === id);
        if (category) {
            setSelectedCategory(category);
            setCurrentLevel('asset');
            const newBreadcrumb: BreadcrumbItem = {
                id,
                name: category.name,
                level: 'assetCategory'
            };
            setSelectedPath([...selectedPath, newBreadcrumb]);
        }
    };

    const handleBreadcrumbClick = (index: number) => {
        const newPath = selectedPath.slice(0, index);
        setSelectedPath(newPath);

        if (index === 0) {
            setSelectedIndustry(null);
            setSelectedType(null);
            setSelectedArea(null);
            setSelectedCategory(null);
            setCurrentLevel('industry');
        } else {
            const previousLevel = selectedPath[index - 1].level;
            switch (previousLevel) {
                case 'industry':
                    setSelectedType(null);
                    setSelectedArea(null);
                    setSelectedCategory(null);
                    setCurrentLevel('businessType');
                    break;
                case 'businessType':
                    setSelectedArea(null);
                    setSelectedCategory(null);
                    setCurrentLevel('area');
                    break;
                case 'area':
                    setSelectedCategory(null);
                    setCurrentLevel('assetCategory');
                    break;
            }
        }
    };

    const handleDescriptionChange = (id: string, description: string) => {
        setAssetDescriptions(prev => ({ ...prev, [id]: description }));
    };

    const handleQuantityChange = (id: string, quantity: number) => {
        setAssetQuantities(prev => ({ ...prev, [id]: quantity }));
    };

    const handleConditionChange = (id: string, condition: 'Poor' | 'Good' | 'Excellent') => {
        setAssetConditions(prev => ({ ...prev, [id]: condition }));
    };

    const handleGoingConcernValueChange = (id: string, value: number) => {
        setAssetGoingConcernValues(prev => ({ ...prev, [id]: value }));
    };

    const handleFireSaleValueChange = (id: string, value: number) => {
        setAssetFireSaleValues(prev => ({ ...prev, [id]: value }));
    };

    const handleEstimatedGoingConcernValueChange = (id: string, value: number) => {
        setAssetEstimatedGoingConcernValues(prev => ({ ...prev, [id]: value }));
    };

    const handleEstimatedFireSaleValueChange = (id: string, value: number) => {
        setAssetEstimatedFireSaleValues(prev => ({ ...prev, [id]: value }));
    };

    const handleImageAdd = async (id: string, file: File) => {
        const newImage: AssetImage = {
            id: Math.random().toString(36).substr(2, 9),
            url: URL.createObjectURL(file),
            timestamp: new Date().toISOString()
        };
        
        setAssetImages(prev => ({
            ...prev,
            [id]: [...(prev[id] || []), newImage]
        }));
    };

    const handleImageDelete = (assetId: string, imageId: string) => {
        setAssetImages(prev => ({
            ...prev,
            [assetId]: prev[assetId]?.filter(img => img.id !== imageId) || []
        }));
    };

    const handleManufacturerChange = (id: string, manufacturer: string) => {
        setAssetManufacturers(prev => ({ ...prev, [id]: manufacturer }));
    };

    const handleModelChange = (id: string, model: string) => {
        setAssetModels(prev => ({ ...prev, [id]: model }));
    };

    const handleSerialNumberChange = (id: string, serialNumber: string) => {
        setAssetSerialNumbers(prev => ({ ...prev, [id]: serialNumber }));
    };

    const handleYearChange = (id: string, year: string) => {
        setAssetYears(prev => ({ ...prev, [id]: year }));
    };

    const handleColourChange = (id: string, colour: string) => {
        setAssetColours(prev => ({ ...prev, [id]: colour }));
    };

    const handleLocationChange = (id: string, location: string) => {
        setAssetLocations(prev => ({ ...prev, [id]: location }));
    };

    const handleLongitudeChange = (id: string, longitude: string) => {
        setAssetLongitudes(prev => ({ ...prev, [id]: longitude }));
    };

    const handleLatitudeChange = (id: string, latitude: string) => {
        setAssetLatitudes(prev => ({ ...prev, [id]: latitude }));
    };

    const handleTimestampChange = (id: string, timestamp: string) => {
        setAssetTimestamps(prev => ({ ...prev, [id]: timestamp }));
    };

    const handleAddNewTile = () => {
        switch (currentLevel) {
            case 'industry':
                // Add new industry logic
                break;
            case 'businessType':
                // Add new business type logic
                if (selectedIndustry) {
                    const newType: BusinessType = {
                        id: `type_${Date.now()}`,
                        name: 'New Business Type',
                        areas: []
                    };
                    selectedIndustry.types.push(newType);
                    setSelectedIndustry({ ...selectedIndustry });
                }
                break;
            case 'area':
                // Add new area logic
                if (selectedType) {
                    const newArea: BusinessArea = {
                        id: `area_${Date.now()}`,
                        name: 'New Area',
                        assetCategories: []
                    };
                    selectedType.areas.push(newArea);
                    setSelectedType({ ...selectedType });
                }
                break;
            case 'assetCategory':
                // Add new asset category logic
                if (selectedArea) {
                    const newCategory: AssetCategory = {
                        id: `category_${Date.now()}`,
                        name: 'New Asset Category',
                        assets: []
                    };
                    selectedArea.assetCategories.push(newCategory);
                    setSelectedArea({ ...selectedArea });
                }
                break;
            case 'asset':
                // Add new asset logic
                if (selectedCategory) {
                    const newAsset: Asset = {
                        id: `asset_${Date.now()}`,
                        name: 'New Asset',
                        description: '',
                        condition: 'Good',
                        images: []
                    };
                    selectedCategory.assets.push(newAsset);
                    setSelectedCategory({ ...selectedCategory });
                }
                break;
        }
    };

    const renderBreadcrumbs = () => (
        <Breadcrumbs 
            separator={<NavigateNextIcon sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.8rem' }} />}
            sx={{ 
                '& .MuiBreadcrumbs-ol': {
                    margin: 0,
                },
                '& .MuiBreadcrumbs-li': {
                    display: 'flex',
                    alignItems: 'center',
                }
            }}
        >
            <Link
                component="button"
                onClick={() => handleBreadcrumbClick(0)}
                sx={{
                    color: 'rgba(255,255,255,0.7)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    transition: 'all 0.2s',
                    '&:hover': {
                        color: '#fff',
                        backgroundColor: 'rgba(255,255,255,0.1)'
                    }
                }}
            >
                <HomeIcon sx={{ fontSize: '1.8rem' }} />
            </Link>
            {selectedPath.map((item, index) => (
                <Link
                    key={item.id}
                    component="button"
                    onClick={() => handleBreadcrumbClick(index + 1)}
                    sx={{
                        color: index === selectedPath.length - 1 ? '#B6991E' : 'rgba(255,255,255,0.7)',
                        textDecoration: 'none',
                        fontSize: '1.3rem',
                        fontWeight: index === selectedPath.length - 1 ? 500 : 400,
                        padding: '6px 12px',
                        borderRadius: '4px',
                        transition: 'all 0.2s',
                        '&:hover': {
                            color: '#fff',
                            backgroundColor: 'rgba(255,255,255,0.1)'
                        }
                    }}
                >
                    {item.name}
                </Link>
            ))}
        </Breadcrumbs>
    );

    const renderCurrentLevel = () => {
        switch (currentLevel) {
            case 'industry':
                return (
                    <TileGrid
                        items={industries}
                        onSelect={handleIndustrySelect}
                        level="industry"
                        onAddNewTile={handleAddNewTile}
                    />
                );
            case 'businessType':
                return selectedIndustry && (
                    <TileGrid
                        items={selectedIndustry.types}
                        onSelect={handleTypeSelect}
                        level="businessType"
                        onAddNewTile={handleAddNewTile}
                    />
                );
            case 'area':
                return selectedType && (
                    <TileGrid
                        items={selectedType.areas}
                        onSelect={handleAreaSelect}
                        level="area"
                        onAddNewTile={handleAddNewTile}
                    />
                );
            case 'assetCategory':
                return selectedArea && (
                    <TileGrid
                        items={selectedArea.assetCategories}
                        onSelect={handleCategorySelect}
                        level="assetCategory"
                        onAddNewTile={handleAddNewTile}
                    />
                );
            case 'asset':
                return selectedCategory && (
                    <TileGrid
                        items={selectedCategory.assets.map(item => ({
                            ...item,
                            description: assetDescriptions[item.id] || item.description || '',
                            quantity: assetQuantities[item.id] || item.quantity || 1,
                            condition: assetConditions[item.id] || item.condition || 'Good',
                            goingConcernValue: assetGoingConcernValues[item.id] || item.goingConcernValue || 0,
                            fireSaleValue: assetFireSaleValues[item.id] || item.fireSaleValue || 0,
                            estimatedGoingConcernValue: assetEstimatedGoingConcernValues[item.id] || item.estimatedGoingConcernValue,
                            estimatedFireSaleValue: assetEstimatedFireSaleValues[item.id] || item.estimatedFireSaleValue,
                            images: assetImages[item.id] || [],
                            manufacturer: assetManufacturers[item.id] || item.manufacturer || '',
                            model: assetModels[item.id] || item.model || '',
                            serialNumber: assetSerialNumbers[item.id] || item.serialNumber || '',
                            year: assetYears[item.id] || item.year || '',
                            colour: assetColours[item.id] || item.colour || '',
                            location: assetLocations[item.id] || item.location || '',
                            longitude: assetLongitudes[item.id] || item.longitude || '',
                            latitude: assetLatitudes[item.id] || item.latitude || '',
                            timestamp: assetTimestamps[item.id] || item.timestamp || ''
                        }))}
                        onSelect={() => {}}
                        level="asset"
                        onDescriptionChange={handleDescriptionChange}
                        onQuantityChange={handleQuantityChange}
                        onConditionChange={handleConditionChange}
                        onGoingConcernValueChange={handleGoingConcernValueChange}
                        onFireSaleValueChange={handleFireSaleValueChange}
                        onEstimatedGoingConcernValueChange={handleEstimatedGoingConcernValueChange}
                        onEstimatedFireSaleValueChange={handleEstimatedFireSaleValueChange}
                        onImageAdd={handleImageAdd}
                        onImageDelete={handleImageDelete}
                        onManufacturerChange={handleManufacturerChange}
                        onModelChange={handleModelChange}
                        onSerialNumberChange={handleSerialNumberChange}
                        onYearChange={handleYearChange}
                        onColourChange={handleColourChange}
                        onLocationChange={handleLocationChange}
                        onLongitudeChange={handleLongitudeChange}
                        onLatitudeChange={handleLatitudeChange}
                        onTimestampChange={handleTimestampChange}
                        onAddNewTile={handleAddNewTile}
                    />
                );
            default:
                return null;
        }
    };

    const menuItems = ['Industries', 'Services', 'About', 'Contact'];

    const renderMobileMenu = () => (
        <Drawer
            anchor="right"
            open={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: '300px',
                    backgroundColor: '#094179',
                    color: '#fff'
                }
            }}
        >
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <IconButton
                    color="inherit"
                    onClick={() => setMobileMenuOpen(false)}
                    sx={{ color: '#fff' }}
                >
                    <CloseIcon />
                </IconButton>
            </Box>
            <List>
                {menuItems.map((item) => (
                    <ListItem 
                        button 
                        key={item}
                        onClick={() => setMobileMenuOpen(false)}
                        sx={{
                            py: 2,
                            borderBottom: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <ListItemText 
                            primary={item} 
                            sx={{ 
                                '& .MuiListItemText-primary': {
                                    fontSize: '1.1rem'
                                }
                            }}
                        />
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            const { width, height } = containerRef.current.getBoundingClientRect();
            console.log(`Container dimensions: ${width} x ${height}`);
        }
    }, []);

    return (
        <Box sx={{ width: '100%' }}>
            <AppBar position="static" sx={{ 
                backgroundColor: '#094179', 
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                width: '100vw'
            }}>
                <Container maxWidth={false} disableGutters>
                    <Toolbar sx={{ 
                        width: '100%',
                        px: { xs: 3, sm: 4 },
                        py: { xs: 1.5, sm: 2 },
                        flexDirection: 'column',
                        gap: 2
                    }}>
                        <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            width: '100%',
                            gap: 3
                        }}>
                            <Box sx={{ 
                                display: 'flex', 
                                alignItems: 'center',
                                gap: 3
                            }}>
                                <Box 
                                    sx={{
                                        backgroundColor: '#fff',
                                        padding: { xs: 1, sm: 1.5 },
                                        borderRadius: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <img 
                                        src={TSALogo}
                                        alt="TSA Logo" 
                                        style={{ 
                                            height: isMobile ? '50px' : '70px',
                                            width: 'auto',
                                            objectFit: 'contain'
                                        }}
                                    />
                                </Box>
                                <Typography 
                                    variant="h4" 
                                    component="div" 
                                    sx={{ 
                                        color: '#fff',
                                        fontWeight: 500,
                                        fontSize: { xs: '2rem', sm: '2.5rem' },
                                        lineHeight: 1.2
                                    }}
                                >
                                    Thainstone Specialist Auctions
                                </Typography>
                            </Box>

                            <Box sx={{ 
                                display: 'flex',
                                alignItems: 'center',
                                gap: 3,
                                ml: 'auto'
                            }}>
                                <Box sx={{
                                    backgroundColor: 'rgba(182,153,30,0.1)',
                                    padding: '8px 16px',
                                    borderRadius: 1,
                                    border: '1px solid rgba(182,153,30,0.3)',
                                }}>
                                    <Typography 
                                        sx={{ 
                                            color: '#FFFFFF',
                                            fontSize: '1.2rem',
                                            fontWeight: 500
                                        }}
                                    >
                                        Project: Example Client
                                    </Typography>
                                </Box>
                                
                                <Box 
                                    sx={{ 
                                        display: 'flex', 
                                        alignItems: 'center',
                                        gap: 1.5,
                                        color: '#fff'
                                    }}
                                >
                                    <AccountCircleIcon sx={{ fontSize: '2.5rem' }} />
                                    <Typography 
                                        sx={{ 
                                            fontSize: '1.5rem',
                                            fontWeight: 500
                                        }}
                                    >
                                        Neil
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            {renderMobileMenu()}

            <Box
                sx={{
                    background: 'linear-gradient(180deg, #094179 0%, #073563 100%)',
                    minHeight: 'calc(100vh - 112px)',
                    width: '100vw',
                    py: { xs: 3, sm: 4 }
                }}
            >
                <Container 
                    maxWidth={false}
                    disableGutters
                    ref={containerRef}
                    sx={{
                        px: { xs: 3, sm: 4 },
                        width: '100%'
                    }}
                >
                    <Box
                        ref={(el) => {
                            if (el) {
                                const { width, height } = el.getBoundingClientRect();
                                console.log('Content Box Dimensions:', {
                                    width,
                                    height,
                                    level: currentLevel
                                });
                            }
                        }}
                        sx={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 2
                        }}
                    >
                        <Typography 
                            variant="h4" 
                            component="h1"
                            sx={{
                                color: '#fff',
                                textAlign: 'center',
                                fontSize: { xs: '1.5rem', sm: '2rem' },
                                fontWeight: 500,
                                mt: 1,
                                mb: 2
                            }}
                        >
                            {currentLevel === 'industry' && 'Select Industry'}
                            {currentLevel === 'businessType' && 'Select Business Type'}
                            {currentLevel === 'area' && 'Select Area'}
                            {currentLevel === 'assetCategory' && 'Select Asset'}
                            {currentLevel === 'asset' && 'View Assets'}
                        </Typography>
                        
                        <Box sx={{ mb: 2.4, display: 'flex', justifyContent: 'center', width: '100%' }}>
                            {renderBreadcrumbs()}
                        </Box>

                        <Box sx={{ width: '100%', display: 'flex', justifyContent: currentLevel === 'asset' ? 'flex-start' : 'center' }}>
                            {renderCurrentLevel()}
                        </Box>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};
