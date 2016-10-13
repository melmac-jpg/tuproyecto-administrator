/**
* Init Class
*/

/*global*/
var app = app || {};

(function ($, window, document, undefined) {

    var InitComponent = function(){

        //Init Attributes
        $.ajaxSetup({
            cache: false,
            headers: {
                'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
            }  
        });
    }

    InitComponent.prototype = {

        /**
        * Constructor or Initialize Method
        */
        initialize: function () {
            //Initialize 
            this.initApp();
            this.select2Trigger();
            this.datepickerTrigger();
        },

        /**
        * Init Backbone Application
        */
        initApp: function () {
            window.app.AppRouter.start();
        },

        /**
        * init select2 plugin
        */
        select2Trigger: function () {
            var _this = this,
                config = {
                  '.choice-select' : {
                    language:"es", 
                    placeholder:'Seleccione una opción',
                    allowClear: true
                    }
                };

            // Instance selects to choice plugin
            for (var selector in config){

                $(selector).each(function(index, el) {
                    var $el = $(el);

                    if( $el.data('select2') == undefined ){
                        $el.select2(config[selector]);
                    }
                });
            }
        },

        /**
        * Trigger datepicker plugin
        */
        datepickerTrigger: function () {

            var config = {
                '.datepicker' : {
                    startDate: '2016-05-12',
                    singleDatePicker: true,
                    language: 'es',
                    locale: {
                        format: 'YYYY-MM-DD',
                        cancelLabel: 'Clear'
                    }
                }
            };

            // set Date Range Picker
            for (var selector in config){
                $(selector).each(function(index, el) {
                    var $el = $(el);

                    if( $el.data('daterangepicker') === undefined )
                        $el.daterangepicker(config[selector]);
                });
            }
        }
    };

    //Init App Components
    //-----------------------
    $(function() {
        window.initComponent = new InitComponent();
        window.initComponent.initialize();
    });

})(jQuery, this, this.document);
